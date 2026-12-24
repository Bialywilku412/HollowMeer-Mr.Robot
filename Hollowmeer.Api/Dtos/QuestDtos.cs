using Hollowmeer.Api.Models;

namespace Hollowmeer.Api.Dtos;

public record QuestDto
{
    public int Id { get; init; }
    public string Name { get; init; } = string.Empty;
    public UserDto Host { get; init; } = null!;
    public string Description { get; init; } = string.Empty;
    public string Village { get; init; } = string.Empty;
    public List<BeastDto> Beasts { get; init; } = new();
    public DateTime DepartureDate { get; init; }
    public int Date { get; init; }
    public List<UserDto> Participants { get; init; } = new();
    public int PartySize { get; init; }
    public int Reward { get; init; }
    public bool IsCancelled { get; init; }
    
}

public record CreateQuestDto
{
    public string Name { get; init; } = string.Empty;
    public int HostId { get; init; }
    public string Description { get; init; } = string.Empty;
    public string Village { get; init; } = string.Empty;
    public List<int> BeastIds { get; init; } = new();
    public DateTime DepartureDate { get; init; }
    public int Date { get; init; }
    public int PartySize { get; init; }
    public int Reward { get; init; }
}