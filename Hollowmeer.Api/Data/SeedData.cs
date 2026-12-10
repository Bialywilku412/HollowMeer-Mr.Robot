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
                new Region { Name = "Forest" },
                new Region { Name = "Dungeon" },
                new Region { Name = "Desert" }
            );
            await context.SaveChangesAsync();
        };

        if (!await context.WeaponTypes.AnyAsync())
        {
            context.WeaponTypes.AddRange(
                new WeaponType { Name = "Sword" },
                new WeaponType { Name = "Dagger" },
                new WeaponType { Name = "Bow" }
            );
            await context.SaveChangesAsync();
        };

        if (!await context.WeaponConditions.AnyAsync())
        {
            context.WeaponConditions.AddRange(
                new WeaponCondition { Name = "New" },
                new WeaponCondition { Name = "Used" },
                new WeaponCondition { Name = "Broken" }
            );
            await context.SaveChangesAsync();
        };

        if (!await context.Beasts.AnyAsync())
        {
            var regions = await context.Regions.OrderBy(r => r.Id).ToListAsync();
            context.Beasts.AddRange(
                new Beast { Name = "Monster1", Region = regions[0], Description = "aaaaaaa", ImageUrl = "/data/aaa" },
                new Beast { Name = "Monster2", Region = regions[1], Description = "bbbbbbb", ImageUrl = "/data/aaa" },
                new Beast { Name = "Monster3", Region = regions[2], Description = "ccccccc", ImageUrl = "/data/aaa" }
            );
        };

        if (!await context.Weapons.AnyAsync())
        {
            var regions = await context.Regions.OrderBy(r => r.Id).ToListAsync();
            var weaponTypes = await context.WeaponTypes.OrderBy(w => w.Id).ToListAsync();
            var weaponConditions = await context.WeaponConditions.OrderBy(w => w.Id).ToListAsync();
            context.Weapons.AddRange(
                new Weapon { Name = "Weapon1", WeaponType = weaponTypes[0], WeaponCondition = weaponConditions[0], Note = "Note1" },
                new Weapon { Name = "Weapon2", WeaponType = weaponTypes[1], WeaponCondition = weaponConditions[1], Note = "Note2" },
                new Weapon { Name = "Weapon3", WeaponType = weaponTypes[2], WeaponCondition = weaponConditions[2], Note = "Note3" }
            );
        };

        await context.SaveChangesAsync();
    }
}
