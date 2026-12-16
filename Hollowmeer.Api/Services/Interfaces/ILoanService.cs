using Hollowmeer.Api.Dtos;

namespace Hollowmeer.Api.Services;

public interface ILoanService
{
    Task<List<LoanDto>> GetAllAsync(string? search = null);
    Task<LoanDto> CreateAsync(int userId, CreateLoanDto dto);
    Task<LoanDto> ReturnAsync(int loanId, int userId, bool isQuartermaster, ReturnLoanDto dto);
    Task<List<LoanDto>> GetMineAsync(int userId);
    Task<List<LoanDto>> GetLateAsync();
    Task<List<LoanDto>> GetByWeaponAsync(int weaponId);
}