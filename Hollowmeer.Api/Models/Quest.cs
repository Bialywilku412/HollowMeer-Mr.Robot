
namespace Hollowmeer.Api.Models;

public class Quest : IEntity
{
    public int Id { get; set; }

    public string Name { get; set; } = string.Empty;

    public User Host { get; set; } = null!;
    public int HostId { get; set; }

    public string Description { get; set; } = string.Empty;

    public string Village { get; set; } = string.Empty;

    public ICollection<Beast> Beasts { get; set; } = new List<Beast>();

    public DateTime DepartureDate { get; set; }

    public int Date { get; set; }

    public ICollection<User> Participants { get; set; } = new List<User>();

    public int PartySize { get; set; }

    public int Reward { get; set; }

    public bool IsCancelled { get; set; } = false;
}
