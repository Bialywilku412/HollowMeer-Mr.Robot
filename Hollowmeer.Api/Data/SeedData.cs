using Hollowmeer.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace Hollowmeer.Api.Data;

public static class SeedData
{
    public static async Task InitializeAsync(WebApplication app)
    {
        using var scope = app.Services.CreateScope();

        var context = scope.ServiceProvider
            .GetRequiredService<AppDbContext>();
        if (!await context.Quests.AnyAsync())
        {
            var host1 = await context.Users.FirstOrDefaultAsync(u => u.Username == "warrior");
            var host2 = await context.Users.FirstOrDefaultAsync(u => u.Username == "warrior");
            var host3 = await context.Users.FirstOrDefaultAsync(u => u.Username == "warrior");

            var beasts = await context.Beasts.ToListAsync();

            if (host1 != null && host2 != null && host3 != null)
            {
                context.Quests.AddRange(
                    new Quest
                    {
                        Name = "The Hollowmere Hunt",
                        Host = host1,
                        Description = "Investigate strange creatures near the village.",
                        Village = "Hollowmere",
                        Beasts = beasts.Take(2).ToList(),
                        DepartureDate = new DateTime(2026, 12, 15),
                        Date = 3,
                        PartySize = 4,
                        Reward = 100,
                        IsCancelled = false
                    },

                    new Quest
                    {
                        Name = "The Forgotten Forest",
                        Host = host2,
                        Description = "Explore the forest and identify the beasts threatening travellers.",
                        Village = "Eldergrove",
                        Beasts = beasts.Skip(2).Take(1).ToList(),
                        DepartureDate = new DateTime(2026, 12, 18),
                        Date = 2,
                        PartySize = 3,
                        Reward = 75,
                        IsCancelled = false
                    },

                    new Quest
                    {
                        Name = "The Mountain Threat",
                        Host = host3,
                        Description = "Investigate reports of dangerous beasts in the mountains.",
                        Village = "Stonehaven",
                        Beasts = beasts.Take(3).ToList(),
                        DepartureDate = new DateTime(2026, 12, 20),
                        Date = 5,
                        PartySize = 5,
                        Reward = 200,
                        IsCancelled = false
                    }
                );

                await context.SaveChangesAsync();
            }
        }

        if (!await context.Users.AnyAsync())
        {
            context.Users.AddRange(
                new User 
                { 
                    Username = "quartermaster",
                    PasswordHash = BCrypt.Net.BCrypt.HashPassword("quartermaster"),
                    Role = "quartermaster"
                },
                new User 
                { 
                    Username = "warrior",
                    PasswordHash = BCrypt.Net.BCrypt.HashPassword("warrior"),
                }
            );
        }

        if (!await context.Regions.AnyAsync())
        {
            context.Regions.AddRange(
                new Region { Name = "Forest road" },
                new Region { Name = "Northern range" },
                new Region { Name = "Marsh" },
                new Region { Name = "Ford" },
                new Region { Name = "Western meadows" },
                new Region { Name = "West valley" },
                new Region { Name = "Old mines" },
                new Region { Name = "Lake" }
            );
            await context.SaveChangesAsync();
        };

        if (!await context.WeaponTypes.AnyAsync())
        {
            context.WeaponTypes.AddRange(
                new WeaponType { Name = "Sword" },
                new WeaponType { Name = "Two-handed sword" },
                new WeaponType { Name = "Crossbow" },
                new WeaponType { Name = "Shield" },
                new WeaponType { Name = "Rope" },
                new WeaponType { Name = "Lantern" },
                new WeaponType { Name = "Lockpick" },
                new WeaponType { Name = "Trap" }
            );
            await context.SaveChangesAsync();
        }

        if (!await context.WeaponConditions.AnyAsync())
        {
            context.WeaponConditions.AddRange(
                new WeaponCondition { Name = "Good" },
                new WeaponCondition { Name = "Worn" },
                new WeaponCondition { Name = "Damaged" }
            );
            await context.SaveChangesAsync();
        }

        if (!await context.Beasts.AnyAsync())
        {
            var region = await context.Regions.ToDictionaryAsync(r => r.Name);

            context.Beasts.AddRange(
                new Beast { Name = "Wolf", Region = region["Forest road"], Description = "A pack that harasses the farmers along the forest road; returns every autumn.", ImageUrl = "/beasts/veenwolf.svg" },
                new Beast { Name = "Wolf", Region = region["Northern range"], Description = "Bigger and greyer than the wolves of the forest road.", ImageUrl = "" },
                new Beast { Name = "Wyvern", Region = region["Marsh"], Description = "Has learned which day the market is.", ImageUrl = "/beasts/asdraak.svg" },
                new Beast { Name = "Mill ghost", Region = region["Ford"], Description = "Stops the mill wheel at midnight.", ImageUrl = "/beasts/mistkruiper.svg" },
                new Beast { Name = "Rabbit", Region = region["Western meadows"], Description = "Nobody believes it until they have been to the western meadows.", ImageUrl = "" },
                new Beast { Name = "Grave warden", Region = region["West valley"], Description = "Guards the burial mounds; only comes out at night.", ImageUrl = "/beasts/grafwachter.svg" },
                new Beast { Name = "Iron beetle", Region = region["Northern range"], Description = "A shell so hard that swords glance off it.", ImageUrl = "/beasts/ijzerkever.svg" },
                new Beast { Name = "Horned lake serpent", Region = region["Lake"], Description = "Pulls fishermen off the jetty into the water.", ImageUrl = "/beasts/meerhoornslang.svg" },
                new Beast { Name = "Mine kobold", Region = region["Old mines"], Description = "Steals lanterns and tools.", ImageUrl = "/beasts/mijnkobold.svg" },
                new Beast { Name = "Shadow marten", Region = region["Old mines"], Description = "Fast and shy; only bites when cornered.", ImageUrl = "/beasts/schaduwmarter.svg" },
                new Beast { Name = "Oak keeper", Region = region["Forest road"], Description = "An old tree spirit; leaves you alone if you stay on the path.", ImageUrl = "/beasts/eikenhoeder.svg" }
            );
        }

        if (!await context.Weapons.AnyAsync())
        {
            var type = await context.WeaponTypes.ToDictionaryAsync(t => t.Name);
            var condition = await context.WeaponConditions.ToDictionaryAsync(c => c.Name);

            context.Weapons.AddRange(
                new Weapon { Name = "Regret", WeaponType = type["Two-handed sword"], WeaponCondition = condition["Worn"], IsDangerous = true, Note = "Heavy; trained members only." },
                new Weapon { Name = "Shortsword I", WeaponType = type["Sword"], WeaponCondition = condition["Good"], IsDangerous = false, Note = "" },
                new Weapon { Name = "Shortsword II", WeaponType = type["Sword"], WeaponCondition = condition["Worn"], IsDangerous = false, Note = "Tip slightly bent." },
                new Weapon { Name = "Crossbow I", WeaponType = type["Crossbow"], WeaponCondition = condition["Good"], IsDangerous = true, Note = "String replaced in spring." },
                new Weapon { Name = "Crossbow II", WeaponType = type["Crossbow"], WeaponCondition = condition["Damaged"], IsDangerous = true, Note = "Trigger sometimes sticks." },
                new Weapon { Name = "Round shield", WeaponType = type["Shield"], WeaponCondition = condition["Worn"], IsDangerous = false, Note = "Dent on the left side." },
                new Weapon { Name = "Tower shield", WeaponType = type["Shield"], WeaponCondition = condition["Good"], IsDangerous = false, Note = "" },
                new Weapon { Name = "Rope (20 m)", WeaponType = type["Rope"], WeaponCondition = condition["Good"], IsDangerous = false, Note = "" },
                new Weapon { Name = "Rope (10 m)", WeaponType = type["Rope"], WeaponCondition = condition["Worn"], IsDangerous = false, Note = "Frayed at one end." },
                new Weapon { Name = "Lantern I", WeaponType = type["Lantern"], WeaponCondition = condition["Damaged"], IsDangerous = false, Note = "Leaks oil." },
                new Weapon { Name = "Lantern II", WeaponType = type["Lantern"], WeaponCondition = condition["Good"], IsDangerous = false, Note = "" },
                new Weapon { Name = "Lockpick set", WeaponType = type["Lockpick"], WeaponCondition = condition["Good"], IsDangerous = false, Note = "One hook missing." },
                new Weapon { Name = "Bear trap (800 lb)", WeaponType = type["Trap"], WeaponCondition = condition["Good"], IsDangerous = true, Note = "Nobody has ever dared to set it." }
            );
        }
        await context.SaveChangesAsync();
        await SeedArmouryAsync(context);
    }
     private static async Task SeedArmouryAsync(AppDbContext context)
    {
        var extraUsers = new (string Username, bool IsTrained)[]
        {
            ("ranger", true),
            ("knight", true),
            ("cleric", true),
            ("squire", false),
            ("rogue", false),
            ("bard", false),
            ("the_wandering_swordsman_of_the_northern_range", true)
        };

        foreach (var (username, isTrained) in extraUsers)
        {
            if (!await context.Users.AnyAsync(u => u.Username == username))
            {
                context.Users.Add(new User
                {
                    Username = username,
                    PasswordHash = BCrypt.Net.BCrypt.HashPassword(username),
                    IsTrained = isTrained
                });
            }
        }
        await context.SaveChangesAsync();

        var type = await context.WeaponTypes.ToDictionaryAsync(t => t.Name);
        var condition = await context.WeaponConditions.ToDictionaryAsync(c => c.Name);

        var extraWeapons = new List<Weapon>
        {
            new() { Name = "Shortsword III", WeaponType = type["Sword"], WeaponCondition = condition["Good"], IsDangerous = false, Note = "" },
            new() { Name = "Longsword", WeaponType = type["Sword"], WeaponCondition = condition["Worn"], IsDangerous = false, Note = "Grip rewrapped last winter." },
            new() { Name = "Claymore", WeaponType = type["Two-handed sword"], WeaponCondition = condition["Good"], IsDangerous = true, Note = "Second only to Regret." },
            new() { Name = "Crossbow III", WeaponType = type["Crossbow"], WeaponCondition = condition["Worn"], IsDangerous = true, Note = "" },
            new() { Name = "Kite shield", WeaponType = type["Shield"], WeaponCondition = condition["Good"], IsDangerous = false, Note = "" },
            new() { Name = "Rope (5 m)", WeaponType = type["Rope"], WeaponCondition = condition["Damaged"], IsDangerous = false, Note = "Short, but holds." },
            new() { Name = "Lantern III", WeaponType = type["Lantern"], WeaponCondition = condition["Good"], IsDangerous = false, Note = "" },
            new() { Name = "Lockpick set II", WeaponType = type["Lockpick"], WeaponCondition = condition["Worn"], IsDangerous = false, Note = "" },
            new() { Name = "Old buckler", WeaponType = type["Shield"], WeaponCondition = condition["Damaged"], IsDangerous = false, IsRetired = true, Note = "Retired: strap torn, wood split." },
            new() { Name = "Cracked crossbow", WeaponType = type["Crossbow"], WeaponCondition = condition["Damaged"], IsDangerous = true, IsRetired = true, Note = "Retired: stock cracked during a drill." }
        };

        foreach (var weapon in extraWeapons)
        {
            if (!await context.Weapons.AnyAsync(w => w.Name == weapon.Name))
                context.Weapons.Add(weapon);
        }
        await context.SaveChangesAsync();

        if (await context.Loans.AnyAsync())
            return;

        var users = await context.Users.ToDictionaryAsync(u => u.Username);
        var weapons = await context.Weapons.ToDictionaryAsync(w => w.Name);
        var today = DateOnly.FromDateTime(DateTime.UtcNow);
        const string wanderer = "the_wandering_swordsman_of_the_northern_range";

        Loan Open(string user, string weapon, int startedDaysAgo) => new()
        {
            UserId = users[user].Id,
            WeaponId = weapons[weapon].Id,
            StartDate = today.AddDays(-startedDaysAgo)
        };

        Loan Returned(string user, string weapon, int startedDaysAgo, int returnedDaysAgo, string note) => new()
        {
            UserId = users[user].Id,
            WeaponId = weapons[weapon].Id,
            StartDate = today.AddDays(-startedDaysAgo),
            ReturnedDate = today.AddDays(-returnedDaysAgo),
            Note = note
        };

        context.Loans.AddRange(
            Open("ranger", "Claymore", 2),
            Open("knight", "Crossbow I", 1),
            Open("bard", "Lantern II", 5),
            Open("cleric", "Kite shield", 13),
            Open("squire", "Rope (20 m)", 30),
            Open(wanderer, "Longsword", 20),

            Returned("warrior", "Shortsword II", 40, 33, "Tip still slightly bent, otherwise fine."),
            Returned("warrior", "Round shield", 25, 20, "The dent on the left side got a bit deeper."),
            Returned("bard", "Lockpick set", 60, 55, "One hook still missing."),
            Returned("bard", "Lantern I", 15, 10, "Leaks oil; carry it upright."),
            Returned("ranger", "Regret", 50, 45, "Heavy as ever. The edge needs attention."),
            Returned("ranger", "Rope (10 m)", 35, 30, "The frayed end is getting worse."),
            Returned("knight", "Bear trap (800 lb)", 90, 85, "Still never set. Nobody dared."),
            Returned("knight", "Tower shield", 20, 8, "Fine."),
            Returned("rogue", "Lockpick set II", 120, 90, "Returned late; two picks bent."),
            Returned("rogue", "Shortsword III", 80, 60, "Returned late after the marsh quest."),
            Returned("rogue", "Lantern III", 40, 20, "Returned late; the glass is cracked."),
            Returned("cleric", "Crossbow II", 200, 180, "Returned late. The trigger sticks more often now."),
            Returned("cleric", "Crossbow III", 100, 80, "Returned late; string frayed."),
            Returned("cleric", "Claymore", 500, 470, "Returned very late, more than a year ago."),
            Returned("squire", "Rope (5 m)", 70, 65, "Short but strong."),
            Returned("quartermaster", "Old buckler", 150, 140, "Strap torn and wood split. Not safe anymore."),
            Returned("knight", "Cracked crossbow", 300, 290, "Stock cracked during the sword-and-crossbow drill. Must be retired."),
            Returned(wanderer, "Shortsword I", 45, 40, "Took it all the way to the northern range and back. Blade is fine, scabbard is scratched, the leather on the grip is starting to wear and someone carved a small wolf into the pommel. Not me.")
        );
        await context.SaveChangesAsync();
    }
}
