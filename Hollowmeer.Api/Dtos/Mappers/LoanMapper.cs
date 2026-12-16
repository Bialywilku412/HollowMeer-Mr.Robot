using Hollowmeer.Api.Models;

namespace Hollowmeer.Api.Dtos;

public static class LoanMapper
{
    public static LoanDto ToDto(Loan loan, bool IsLate) => new()
    {
        Id = loan.Id,
        Weapon =  WeaponMapper.ToDto(loan.Weapon, false),
        User = new UserDto
        {
            Id = loan.User.Id,
            Username = loan.User.Username
        },
        StartDate = loan.StartDate,
        ReturnedDate = loan.ReturnedDate,
        IsLate = IsLate,
        Note = loan.Note
    };
}