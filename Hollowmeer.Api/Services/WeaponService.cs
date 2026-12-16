using Hollowmeer.Api.Dtos;
using Hollowmeer.Api.Models;
using Hollowmeer.Api.Repositories;
using Hollowmeer.Api.Exceptions;

namespace Hollowmeer.Api.Services;

public class WeaponService : IWeaponService
{
    private readonly IRepository<Weapon> _weapons;
    private readonly IRepository<WeaponType> _weaponTypes;
    private readonly IRepository<WeaponCondition> _weaponConditions;
    private readonly IRepository<Loan> _loans;

    public WeaponService(IRepository<Weapon> weapons, IRepository<WeaponType> weaponTypes, IRepository<WeaponCondition> weaponConditions, IRepository<Loan> loans)
    {
        _weapons = weapons;
        _weaponTypes = weaponTypes;
        _weaponConditions = weaponConditions;
        _loans = loans;
    }

    private static readonly string[] Statuses = { "available", "onloan", "retired" };

    public async Task<List<WeaponDto>> GetAllAsync(string? search, string? status, bool? dangerous)
    {
        if (status is not null && !Statuses.Contains(status))
            throw new BadRequestException($"Unknown status '{status}'. Use available, onloan or retired.");

        var weapons = string.IsNullOrWhiteSpace(search)
            ? await _weapons.GetAllAsync()
            : await _weapons.FindAsync(w => w.Name.ToLower().Contains(search.ToLower()));

        var openLoans = await _loans.FindAsync(l => l.ReturnedDate == null);
        var onLoanIds = openLoans.Select(l => l.WeaponId).ToHashSet();

        var result = weapons.Select(w => WeaponMapper.ToDto(w, onLoanIds.Contains(w.Id)));

        result = status switch
        {
            "available" => result.Where(w => !w.IsRetired && !w.IsOnLoan),
            "onloan" => result.Where(w => w.IsOnLoan),
            "retired" => result.Where(w => w.IsRetired),
            _ => result
        };

        if (dangerous == true)
            result = result.Where(w => w.IsDangerous);

        return result.ToList();
    }

    public async Task<WeaponDto?> GetByIdAsync(int id)
    {
        var weapon = await _weapons.GetByIdAsync(id);
        if (weapon is null) return null;
        var onLoan = await IsOnLoanAsync(weapon.Id);
        return WeaponMapper.ToDto(weapon, onLoan);
    }

    public async Task<WeaponDto> CreateAsync(CreateWeaponDto dto)
    {
        var weaponType = await GetRequiredWeaponTypeAsync(dto.WeaponTypeId);
        var weaponCondition = await GetRequiredWeaponConditionAsync(dto.WeaponConditionId);

        var weapon = new Weapon
        {
            Name = dto.Name,
            WeaponType = weaponType,
            WeaponCondition = weaponCondition,
            IsDangerous = dto.IsDangerous,
            Note = dto.Note
        };

        _weapons.Add(weapon);
        await _weapons.SaveChangesAsync();
        return WeaponMapper.ToDto(weapon, false);
    }

    public async Task<WeaponDto?> UpdateAsync(int id, UpdateWeaponDto dto)
    {
        var weapon = await _weapons.GetByIdAsync(id);
        if (weapon is null) return null;

        var onLoan = await IsOnLoanAsync(weapon.Id);
        var weaponType = await GetRequiredWeaponTypeAsync(dto.WeaponTypeId);
        var weaponCondition = await GetRequiredWeaponConditionAsync(dto.WeaponConditionId);

        weapon.Name = dto.Name;
        weapon.WeaponType = weaponType;
        weapon.WeaponCondition = weaponCondition;
        weapon.IsDangerous = dto.IsDangerous;
        weapon.Note = dto.Note;

        await _weapons.SaveChangesAsync();
        return WeaponMapper.ToDto(weapon, onLoan);
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var weapon = await _weapons.GetByIdAsync(id);
        if (weapon is null) return false;

        _weapons.Delete(weapon);
        await _weapons.SaveChangesAsync();

        return true;
    }

    public async Task<WeaponDto> RetireAsync(int id)
    {
        var weapon = await _weapons.GetByIdAsync(id)
            ?? throw new NotFoundException($"Weapon {id} not found.");

        if (weapon.IsRetired)
            throw new ConflictException("This weapon is already retired.");

        var onLoan = await IsOnLoanAsync(weapon.Id);

        weapon.IsRetired = true;
        await _weapons.SaveChangesAsync();
        return WeaponMapper.ToDto(weapon, onLoan);
    }

    private async Task<WeaponType> GetRequiredWeaponTypeAsync(int weaponTypeId)
    {
        var weaponType = await _weaponTypes.GetByIdAsync(weaponTypeId);
        if (weaponType is null)
            throw new BadRequestException($"There is no weapon type with id {weaponTypeId}");
        return weaponType;
    }

    private async Task<WeaponCondition> GetRequiredWeaponConditionAsync(int weaponConditionId)
    {
        var weaponCondition = await _weaponConditions.GetByIdAsync(weaponConditionId);
        if (weaponCondition is null)
            throw new BadRequestException($"There is no weapon condition with id {weaponConditionId}");
        return weaponCondition;
    }

    private async Task<bool> IsOnLoanAsync(int weaponId)
    {
        var onLoan = (await _loans.FindAsync(l => l.WeaponId == weaponId && l.ReturnedDate == null)).Any();
        if (onLoan)
            throw new ConflictException("This weapon is on loan. It must be returned before it can be retired.");
        return onLoan;
    }
}