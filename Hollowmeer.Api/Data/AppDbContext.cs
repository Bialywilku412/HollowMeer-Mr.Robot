
using Hollowmeer.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace Hollowmeer.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options) { }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        modelBuilder.Entity<Beast>().HasIndex(b => new { b.Name, b.RegionId}).IsUnique();

        // Beast relationships
        modelBuilder.Entity<Beast>()
            .Navigation(b => b.Region)
            .AutoInclude();

        // Weapon relationships
        modelBuilder.Entity<Weapon>()
            .Navigation(w => w.WeaponType)
            .AutoInclude();

        modelBuilder.Entity<Weapon>()
            .Navigation(w => w.WeaponCondition)
            .AutoInclude();

        // Unique username
        modelBuilder.Entity<User>()
            .HasIndex(u => u.Username)
            .IsUnique();

        // Quest -> User (one host per quest)
        modelBuilder.Entity<Quest>()
            .HasOne(q => q.Host)
            .WithMany(u => u.HostedQuests)
            .HasForeignKey(q => q.HostId)
            .OnDelete(DeleteBehavior.Restrict);

        // Quest <-> Beast (many-to-many)
        modelBuilder.Entity<Quest>()
            .HasMany(q => q.Beasts)
            .WithMany(b => b.Quests);

        // User <-> Quest (many-to-many: users joining quests)
        modelBuilder.Entity<User>()
            .HasMany(u => u.JoinedQuests)
            .WithMany(q => q.Participants)
            .UsingEntity(join => join.ToTable("QuestParticipants"));
        
        modelBuilder.Entity<Loan>()
            .Navigation(l => l.User)
            .AutoInclude();
        
        modelBuilder.Entity<Loan>()
            .Navigation(l => l.Weapon)
            .AutoInclude();
    }

    public DbSet<Beast> Beasts => Set<Beast>();
    public DbSet<Region> Regions => Set<Region>();
    public DbSet<Quest> Quests => Set<Quest>();
    public DbSet<Weapon> Weapons => Set<Weapon>();
    public DbSet<WeaponType> WeaponTypes => Set<WeaponType>();
    public DbSet<WeaponCondition> WeaponConditions => Set<WeaponCondition>();
    public DbSet<User> Users => Set<User>();
    public DbSet<Loan> Loans => Set<Loan>();
}
