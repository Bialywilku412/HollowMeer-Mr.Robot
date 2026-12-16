using Hollowmeer.Api.Models;

namespace Hollowmeer.Api.Dtos;

public static class WeaponMapper
{
    public static WeaponDto ToDto(Weapon weapon, bool isOnLoan) => new()
    {
        Id = weapon.Id,
        Name = weapon.Name,
        WeaponType =  new WeaponTypeDto
        {
            Id = weapon.WeaponType.Id,
            Name = weapon.WeaponType.Name
        },
        WeaponCondition = new WeaponConditionDto
        {
            Id = weapon.WeaponCondition.Id,
            Name = weapon.WeaponCondition.Name
        },
        IsDangerous = weapon.IsDangerous,
        IsOnLoan = isOnLoan,
        IsRetired = weapon.IsRetired,
        Note = weapon.Note
    };
}