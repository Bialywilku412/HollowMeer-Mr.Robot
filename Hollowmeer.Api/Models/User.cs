namespace Hollowmeer.Api.Models;

public class User : IEntity
{
    public int Id { get; set; }
    public string Username { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty;
    public string Role { get; set; } = "member";
    public bool IsTrained { get; set; } = false;

    public string? ProfilePictureUrl { get; set; }

    public ICollection<Quest> HostedQuests { get; set; } = new List<Quest>();

    public ICollection<Quest> JoinedQuests { get; set; } = new List<Quest>();


}