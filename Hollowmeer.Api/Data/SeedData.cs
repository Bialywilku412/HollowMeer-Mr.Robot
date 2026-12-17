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
                new Beast { Name = "Rabbit", Region = region["Western meadows"], Description = "Nobody believes it until they have been to the western meadows.", ImageUrl = "/beasts/weidekonijn.svg" },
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
        await SeedGuildAsync(context);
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

    private static async Task SeedGuildAsync(AppDbContext context)
    {
        var members = new (string Username, bool IsTrained)[]
        {
            ("aldric", true),
            ("brenna", true),
            ("corwin", false),
            ("dagny", true),
            ("elowen", false),
            ("fenwick", false),
            ("gisela", true),
            ("hamund", false),
            ("isolde", true),
            ("jory", false),
            ("kestrel", true),
            ("lio", false),
            ("maren", false),
            ("niall", true),
            ("odette", false),
            ("pip", false)
        };

        foreach (var (username, isTrained) in members)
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

        var extraRegions = new[] { "Southern hills", "Mill ford", "Old watchtower", "Salt flats" };
        foreach (var name in extraRegions)
        {
            if (!await context.Regions.AnyAsync(r => r.Name == name))
                context.Regions.Add(new Region { Name = name });
        }
        await context.SaveChangesAsync();

        var region = await context.Regions.ToDictionaryAsync(r => r.Name);

        var extraBeasts = new List<Beast>
        {
            new() { Name = "Wolf", Region = region["Southern hills"], Description = "A lone old wolf that follows travellers but never attacks.", IsDangerous = false, ImageUrl = "" },
            new() { Name = "Marsh troll", Region = region["Marsh"], Description = "Lives under the plank path and demands a toll in bread.", IsDangerous = true, ImageUrl = "/beasts/moerastrol.svg" },
            new() { Name = "Giant toad", Region = region["Marsh"], Description = "Swallows lanterns. Harmless otherwise.", IsDangerous = false, ImageUrl = "/beasts/reuzenpad.svg" },
            new() { Name = "Will-o'-the-wisp", Region = region["Marsh"], Description = "Leads people off the path at dusk.", IsDangerous = false, ImageUrl = "/beasts/dwaallicht.svg" },
            new() { Name = "Stone giant", Region = region["Northern range"], Description = "Throws boulders when woken. Sleeps most of the year.", IsDangerous = true, ImageUrl = "/beasts/steenreus.svg" },
            new() { Name = "Cave bear", Region = region["Old mines"], Description = "Moved into the lower shaft last winter.", IsDangerous = true, ImageUrl = "/beasts/holenbeer.svg" },
            new() { Name = "Bandit ghost", Region = region["Old watchtower"], Description = "Still guards the tower he died in. Rattles chains, mostly.", IsDangerous = false, ImageUrl = "/beasts/struikroversgeest.svg" },
            new() { Name = "Harpy", Region = region["Old watchtower"], Description = "Nests on the roof and steals anything shiny.", IsDangerous = true, ImageUrl = "/beasts/harpij.svg" },
            new() { Name = "Salt wyrm", Region = region["Salt flats"], Description = "Burrows under the crust and comes up under carts.", IsDangerous = true, ImageUrl = "/beasts/zoutworm.svg" },
            new() { Name = "Dust imp", Region = region["Salt flats"], Description = "Steals boots while you sleep.", IsDangerous = false, ImageUrl = "/beasts/stofduivel.svg" },
            new() { Name = "River nixie", Region = region["Mill ford"], Description = "Sings from under the bridge; the miller's boy has stopped listening.", IsDangerous = false, ImageUrl = "/beasts/riviernikker.svg" },
            new() { Name = "Boar of the meadows", Region = region["Western meadows"], Description = "Twice the size of a normal boar and twice as angry.", IsDangerous = true, ImageUrl = "/beasts/wildzwijn.svg" },
            new() { Name = "The very old and very patient spider of the southern hills", Region = region["Southern hills"], Description = "Has been weaving the same web across the hill pass for longer than the guild exists.", IsDangerous = true, ImageUrl = "/beasts/heuvelspin.svg" }
        };

        foreach (var beast in extraBeasts)
        {
            if (!await context.Beasts.AnyAsync(b => b.Name == beast.Name && b.RegionId == beast.Region.Id))
                context.Beasts.Add(beast);
        }
        await context.SaveChangesAsync();

        if (await context.Quests.CountAsync() >= 10)
            return;

        var users = await context.Users.ToDictionaryAsync(u => u.Username);
        var beasts = await context.Beasts.ToListAsync();
        var today = DateTime.UtcNow.Date;

        Beast B(string name, string regionName) => beasts.First(b => b.Name == name && b.Region.Name == regionName);
        List<User> U(params string[] names) => names.Select(n => users[n]).ToList();

        Quest Q(string name, string host, string village, string description, int departsInDays, int days, int partySize, bool cancelled, List<Beast> questBeasts, List<User> party) => new()
        {
            Name = name,
            Host = users[host],
            Village = village,
            Description = description,
            DepartureDate = today.AddDays(departsInDays),
            Date = days,
            PartySize = partySize,
            Reward = 0,
            IsCancelled = cancelled,
            Beasts = questBeasts,
            Participants = party
        };

        context.Quests.AddRange(
            Q("Wolves of the forest road", "ranger", "Ashby", "The same farmer as last month: the wolves are back at his sheep.", 3, 2, 4, false, new() { B("Wolf", "Forest road") }, U("aldric", "corwin")),
            Q("The wyvern and the market", "knight", "Marshgate", "The wyvern comes every market day. Two parties tried in winter.", 7, 4, 6, false, new() { B("Wyvern", "Marsh") }, U("brenna", "dagny", "gisela")),
            Q("Midnight at the mill", "cleric", "Fordham", "A ghost stops the mill wheel at midnight.", 1, 1, 3, false, new() { B("Mill ghost", "Ford") }, U("elowen")),
            Q("Kobolds in the lower shaft", "isolde", "Coppermouth", "Lanterns and picks keep disappearing in the old mines.", 10, 3, 5, false, new() { B("Mine kobold", "Old mines"), B("Shadow marten", "Old mines") }, U("fenwick", "jory")),
            Q("The cave bear", "dagny", "Coppermouth", "Something big has moved into the lower shaft.", 14, 3, 4, false, new() { B("Cave bear", "Old mines") }, U("kestrel", "niall")),
            Q("Toll under the planks", "gisela", "Marshgate", "The marsh troll wants bread again. The baker refuses.", 5, 2, 4, false, new() { B("Marsh troll", "Marsh") }, U("aldric")),
            Q("Lights in the marsh", "brenna", "Marshgate", "Two children followed the lights and came back at dawn.", 2, 1, 3, false, new() { B("Will-o'-the-wisp", "Marsh") }, new()),
            Q("Serpent on the jetty", "niall", "Lakeside", "Fishermen are pulled off the jetty.", 21, 5, 6, false, new() { B("Horned lake serpent", "Lake") }, U("isolde", "kestrel", "brenna", "knight")),
            Q("Boulders on the pass", "aldric", "High Cairn", "The stone giant woke up early this year.", 30, 6, 6, false, new() { B("Stone giant", "Northern range") }, U("dagny", "niall")),
            Q("The harpy's nest", "kestrel", "Towerfoot", "Everything shiny in the village is gone.", 9, 2, 4, false, new() { B("Harpy", "Old watchtower") }, U("gisela")),
            Q("Chains in the tower", "corwin", "Towerfoot", "The bandit ghost scares the shepherds. Probably harmless.", 4, 1, 3, false, new() { B("Bandit ghost", "Old watchtower") }, U("pip", "lio")),
            Q("Carts under the crust", "ranger", "Saltwell", "Three carts lost to the salt wyrm this month.", 18, 4, 5, false, new() { B("Salt wyrm", "Salt flats") }, U("aldric", "isolde")),
            Q("Missing boots", "pip", "Saltwell", "Dust imps took every boot in the inn.", 6, 1, 2, false, new() { B("Dust imp", "Salt flats") }, new()),
            Q("Song under the bridge", "maren", "Fordham", "The nixie sings and the miller's boy keeps walking into the river.", 8, 1, 3, false, new() { B("River nixie", "Mill ford") }, U("odette")),
            Q("The angry boar", "knight", "Westfield", "It flattened a fence and a scarecrow.", 12, 2, 4, false, new() { B("Boar of the meadows", "Western meadows") }, U("brenna")),
            Q("Rabbit of the western meadows", "warrior", "Westfield", "Nobody believes the farmer. Go and see.", 15, 1, 3, false, new() { B("Rabbit", "Western meadows") }, U("hamund", "maren")),
            Q("The web over the hill pass", "isolde", "Southbrook", "Traders refuse the southern pass because of the spider.", 40, 7, 6, false, new() { B("The very old and very patient spider of the southern hills", "Southern hills") }, U("gisela", "kestrel", "niall")),
            Q("Wolves of the northern range", "dagny", "High Cairn", "Bigger, greyer wolves than on the forest road.", -20, 3, 4, false, new() { B("Wolf", "Northern range") }, U("aldric", "ranger")),
            Q("Mounds at night", "cleric", "Westvale", "The grave warden walked as far as the village.", -10, 2, 4, false, new() { B("Grave warden", "West valley") }, U("isolde")),
            Q("Lantern thief", "jory", "Coppermouth", "Cancelled: the lanterns were found in the storeroom.", 3, 1, 2, true, new() { B("Mine kobold", "Old mines") }, new()),
            Q("Iron beetles in the quarry", "niall", "High Cairn", "Cancelled: the quarry is flooded until spring.", 11, 3, 4, true, new() { B("Iron beetle", "Northern range") }, U("dagny")),
            Q("A walk past the oak keeper", "lio", "Ashby", "Escort the miller's cart along the forest road. Stay on the path.", 0, 1, 2, false, new() { B("Oak keeper", "Forest road") }, new())
        );
        await context.SaveChangesAsync();
    }
}
