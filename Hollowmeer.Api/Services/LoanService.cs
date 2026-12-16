using Hollowmeer.Api.Dtos;
using Hollowmeer.Api.Exceptions;
using Hollowmeer.Api.Models;
using Hollowmeer.Api.Repositories;

namespace Hollowmeer.Api.Services;

public class LoanService : ILoanService
{
    private readonly IRepository<Loan> _loans;
    private readonly IRepository<User> _users;
    private readonly IRepository<Weapon> _weapons;
    private readonly IRepository<WeaponCondition> _weaponConditions;
    private readonly int _maxDaysToLoan;
    private readonly int _maxLateLoansPerYear;

    public LoanService(
        IRepository<Loan> loans,
        IRepository<User> users,
        IRepository<Weapon> weapons,
        IRepository<WeaponCondition> weaponConditions,
        IConfiguration configuration)
    {
        _loans = loans;
        _users = users;
        _weapons = weapons;
        _weaponConditions = weaponConditions;
        _maxDaysToLoan = configuration.GetValue<int>("Armoury:MaxLoanDays");
        _maxLateLoansPerYear = configuration.GetValue<int>("Armoury:MaxLateReturnsPerYear");
    }

    public async Task<List<LoanDto>> GetAllAsync(string? search = null)
    {
        var loans = string.IsNullOrWhiteSpace(search)
            ? await _loans.GetAllAsync()
            : await _loans.FindAsync(
                l => l.Weapon.Name.ToLower().Contains(search.ToLower()));

        return loans.Select(l => LoanMapper.ToDto(l, IsLate(l))).ToList();
    }

    public async Task<LoanDto> CreateAsync(int userId, CreateLoanDto dto)
    {
        var weapon = await _weapons.GetByIdAsync(dto.WeaponId)
            ?? throw new NotFoundException($"There is no weapon with id {dto.WeaponId}.");

        if (weapon.IsRetired)
            throw new ConflictException($"{weapon.Name} is retired.");

        var openForWeapon = await _loans.FindAsync(l => l.WeaponId == weapon.Id && l.ReturnedDate == null);
        if (openForWeapon.Any())
            throw new ConflictException($"{weapon.Name} is already on loan.");

        var user = await _users.GetByIdAsync(userId)
            ?? throw new NotFoundException($"There is no user with id {userId}.");

        if (weapon.IsDangerous && !user.IsTrained)
            throw new ForbiddenException("Only trained members may loan dangerous weapons.");

        var history = await _loans.FindAsync(l => l.UserId == userId);

        if (history.Any(l => l.ReturnedDate == null && IsLate(l)))
            throw new ConflictException("You have an overdue loan. Return it before loaning again.");

        var oneYearAgo = Today().AddDays(-365);
        var lateLoans = history.Count(l => l.ReturnedDate != null && l.ReturnedDate >= oneYearAgo && IsLate(l));
        if (lateLoans >= _maxLateLoansPerYear)
            throw new ConflictException($"You returned {lateLoans} loans late in the past year and cannot loan for now.");

        var loan = new Loan
        {
            WeaponId = weapon.Id,
            UserId = userId,
            StartDate = Today()
        };

        _loans.Add(loan);
        await _loans.SaveChangesAsync();

        var saved = await _loans.GetByIdAsync(loan.Id)
            ?? throw new InvalidOperationException("Loan was not saved.");

        return LoanMapper.ToDto(saved, false);
    }

    public async Task<LoanDto> ReturnAsync(int loanId, int userId, bool isQuartermaster, ReturnLoanDto dto)
    {
        var loan = await _loans.GetByIdAsync(loanId)
            ?? throw new NotFoundException($"There is no loan with id {loanId}.");

        if (loan.ReturnedDate != null)
            throw new ConflictException("This loan has already been returned.");

        if (loan.UserId != userId && !isQuartermaster)
            throw new ForbiddenException("Only the borrower or the quartermaster can record this return.");

        var condition = await _weaponConditions.GetByIdAsync(dto.WeaponConditionId)
            ?? throw new BadRequestException($"There is no weapon condition with id {dto.WeaponConditionId}.");

        loan.ReturnedDate = Today();
        loan.Note = dto.Note.Trim();

        var weapon = await _weapons.GetByIdAsync(loan.WeaponId)
            ?? throw new NotFoundException($"There is no weapon with id {loan.WeaponId}.");
        weapon.WeaponConditionId = condition.Id;

        await _loans.SaveChangesAsync();

        var saved = await _loans.GetByIdAsync(loan.Id)
            ?? throw new InvalidOperationException("Loan was not saved.");

        return LoanMapper.ToDto(saved, IsLate(saved));
    }

    public async Task<List<LoanDto>> GetMineAsync(int userId)
    {
        var loans = await _loans.FindAsync(l => l.UserId == userId);

        return loans
            .OrderByDescending(l => l.StartDate)
            .Select(l => LoanMapper.ToDto(l, IsLate(l)))
            .ToList();
    }

    public async Task<List<LoanDto>> GetLateAsync()
    {
        var open = await _loans.FindAsync(l => l.ReturnedDate == null);

        return open
            .Where(IsLate)
            .OrderBy(l => l.StartDate)
            .Select(l => LoanMapper.ToDto(l, true))
            .ToList();
    }

    public async Task<List<LoanDto>> GetByWeaponAsync(int weaponId)
    {
        var weapon = await _weapons.GetByIdAsync(weaponId)
            ?? throw new NotFoundException($"There is no weapon with id {weaponId}.");

        var loans = await _loans.FindAsync(l => l.WeaponId == weapon.Id);

        return loans
            .OrderByDescending(l => l.StartDate)
            .Select(l => LoanMapper.ToDto(l, IsLate(l)))
            .ToList();
    }

    private bool IsLate(Loan loan)
    {
        var end = loan.ReturnedDate ?? Today();
        return end > loan.StartDate.AddDays(_maxDaysToLoan);
    }

    private static DateOnly Today() => DateOnly.FromDateTime(DateTime.UtcNow);
}