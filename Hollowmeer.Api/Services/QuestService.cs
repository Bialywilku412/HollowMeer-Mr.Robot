
using Hollowmeer.Api.Dtos;
using Hollowmeer.Api.Models;
using Hollowmeer.Api.Repositories;

namespace Hollowmeer.Api.Services;

public class QuestService : IQuestService
{
    private readonly IRepository<Quest> _quests;
    private readonly IRepository<User> _users;
    private readonly IRepository<Beast> _beasts;

    public QuestService(
        IRepository<Quest> quests,
        IRepository<User> users,
        IRepository<Beast> beasts)
    {
        _quests = quests;
        _users = users;
        _beasts = beasts;
    }

    public async Task<List<QuestDto>> GetAllAsync()
    {
        var quests = await _quests.GetAllAsync(
            q => q.Host,
            q => q.Beasts,
            q => q.Participants
        );

        return quests.Select(ToDto).ToList();
    }

    public async Task<QuestDto?> GetByIdAsync(int id)
    {
        var quest = await _quests.GetByIdAsync(
            id,
            q => q.Host,
            q => q.Beasts,
            q => q.Participants
        );

        return quest == null ? null : ToDto(quest);
    }

    public async Task<QuestDto> CreateAsync(CreateQuestDto dto)
    {
        var host = await _users.GetByIdAsync(dto.HostId);

        if (host == null)
            throw new InvalidOperationException("Host not found.");

        var beasts = new List<Beast>();

        foreach (var beastId in dto.BeastIds)
        {
            var beast = await _beasts.GetByIdAsync(beastId);

            if (beast == null)
                throw new InvalidOperationException(
                    $"Beast with ID {beastId} not found.");

            beasts.Add(beast);
        }

        var quest = new Quest
        {
            Name = dto.Name,
            Host = host,
            HostId = host.Id,
            Description = dto.Description,
            Village = dto.Village,
            Beasts = beasts,
            DepartureDate = dto.DepartureDate,
            Date = dto.Date,
            PartySize = dto.PartySize,
            Reward = dto.Reward,
            IsCancelled = false
        };

        _quests.Add(quest);
        await _quests.SaveChangesAsync();

        return ToDto(quest);
    }

    public async Task<QuestDto?> UpdateAsync(int id, CreateQuestDto dto)
    {
        var quest = await _quests.GetByIdAsync(
            id,
            q => q.Host,
            q => q.Beasts
        );

        if (quest == null)
            return null;

        var host = await _users.GetByIdAsync(dto.HostId);

        if (host == null)
            throw new InvalidOperationException("Host not found.");

        var beasts = new List<Beast>();

        foreach (var beastId in dto.BeastIds)
        {
            var beast = await _beasts.GetByIdAsync(beastId);

            if (beast == null)
                throw new InvalidOperationException(
                    $"Beast with ID {beastId} not found.");

            beasts.Add(beast);
        }

        quest.Name = dto.Name;
        quest.Host = host;
        quest.HostId = host.Id;
        quest.Description = dto.Description;
        quest.Village = dto.Village;
        quest.Beasts = beasts;
        quest.DepartureDate = dto.DepartureDate;
        quest.Date = dto.Date;
        quest.PartySize = dto.PartySize;
        quest.Reward = dto.Reward;

        await _quests.SaveChangesAsync();

        return ToDto(quest);
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var quest = await _quests.GetByIdAsync(id);

        if (quest == null)
            return false;

        _quests.Delete(quest);
        await _quests.SaveChangesAsync();

        return true;
    }
    public async Task<QuestDto?> JoinAsync(int questId, int userId)
    {
        var quest = await _quests.GetByIdAsync(
            questId,
            q => q.Host,
            q => q.Beasts,
            q => q.Participants
        );

        if (quest == null)
            return null;

        if (quest.IsCancelled)
            throw new InvalidOperationException("This quest has been cancelled.");

        if (quest.Participants.Any(p => p.Id == userId))
            throw new InvalidOperationException("You have already joined this quest.");

        if (quest.Participants.Count >= quest.PartySize)
            throw new InvalidOperationException("This quest is full.");

        var user = await _users.GetByIdAsync(userId);

        if (user == null)
            throw new InvalidOperationException("User not found.");

        quest.Participants.Add(user);

        await _quests.SaveChangesAsync();

        return ToDto(quest);
    }

    public async Task<QuestDto?> LeaveAsync(int questId, int userId)
    {
        var quest = await _quests.GetByIdAsync(
            questId,
            q => q.Host,
            q => q.Beasts,
            q => q.Participants
        );

        if (quest == null)
            return null;

        var participant = quest.Participants
            .FirstOrDefault(p => p.Id == userId);

        if (participant == null)
            throw new InvalidOperationException("You have not joined this quest.");

        quest.Participants.Remove(participant);

        await _quests.SaveChangesAsync();

        return ToDto(quest);
    }
    private static bool IsUserInQuest(Quest quest, int userId)
    {
        return quest.Participants.Any(p => p.Id == userId);
    }

    private static QuestDto ToDto(Quest quest)
    {
        if (quest.Host == null)
            throw new InvalidOperationException(
                $"Quest {quest.Id} has no Host.");

        return new QuestDto
        {
            Id = quest.Id,
            Name = quest.Name,

            Host = new UserDto
            {
                Id = quest.Host.Id,
                Username = quest.Host.Username,
                Role = quest.Host.Role,
                ProfilePictureUrl = quest.Host.ProfilePictureUrl
            },

            Description = quest.Description,
            Village = quest.Village,

            Beasts = quest.Beasts?.Select(b => new BeastDto
            {
                Id = b.Id,
                Name = b.Name
            }).ToList() ?? new List<BeastDto>(),

            DepartureDate = quest.DepartureDate,
            Date = quest.Date,
            Participants = quest.Participants?.Select(p => new UserDto
            {
                Id = p.Id,
                Username = p.Username,
                Role = p.Role,
                ProfilePictureUrl = p.ProfilePictureUrl
            }).ToList() ?? new List<UserDto>(),
            PartySize = quest.PartySize,
            Reward = quest.Reward,
            IsCancelled = quest.IsCancelled,

            
        };
    }
}
