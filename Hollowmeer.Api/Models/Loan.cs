namespace Hollowmeer.Api.Models;

public class Loan : IEntity
{
    public int Id { get; set; }
    public int WeaponId { get; set; }
    public Weapon Weapon { get; set; } = null!;
    public int UserId { get; set; }
    public User User { get; set; } = null!;
    public DateOnly StartDate { get; set; }
    public DateOnly? ReturnedDate { get; set; }
    public string? Note { get; set; }

}