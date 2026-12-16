using System.ComponentModel.DataAnnotations;

namespace Hollowmeer.Api.Dtos;

public record LoanDto
{
    public int Id { get; init; }
    public WeaponDto Weapon { get; init; } = null!;
    public UserDto User { get; init; } = null!;
    public DateOnly StartDate { get; init; }
    public DateOnly? ReturnedDate { get; init; }
    public bool IsLate { get; init; }
    public string? Note { get; init; }
}
public record CreateLoanDto
{
    [Range(1, int.MaxValue)]
    public int WeaponId { get; init; }
}

public record ReturnLoanDto
{
    [Required]
    [StringLength(500, MinimumLength = 3)]
    public string Note { get; init; } = string.Empty;
    [Range(1, int.MaxValue)]
    public int WeaponConditionId { get; init; }
}