namespace Hollowmeer.Api.Models;

public class User : IEntity
{
    public int Id { get; set; }
    public string Username { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty;
    public string Role { get; set; } = "member";

    public ICollection<Quest> HostedQuests { get; set; } = new List<Quest>();
}