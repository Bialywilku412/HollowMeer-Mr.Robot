using System.ComponentModel.DataAnnotations;

namespace Hollowmeer.Api.Dtos;

public record BeastDto
{
    public int Id { get; init; }
    public string Name { get; init; } = string.Empty;
    public RegionDto Region { get; init; } = null!;
    public bool IsDangerous { get; init; }
    public string Description { get; init; }
    public string ImageUrl { get; init; }
}

public record CreateBeastDto
{
    [Required]
    [StringLength(100, MinimumLength = 3)]
    public string Name { get; init; } = string.Empty;
    [Required]
    public int RegionId { get; init; }
    public bool IsDangerous { get; init; }
    public string Description { get; init; }
    public string ImageUrl { get; init; }
}

public record UpdateBeastDto
{
    [Required]
    [StringLength(100, MinimumLength = 3)]
    public string Name { get; init; } = string.Empty;
    [Required]
    public int RegionId { get; init; }
    public bool IsDangerous { get; init; }
    public string Description { get; init; }
    public string ImageUrl { get; init; }
}

public record MarkDangerousBeastDto
{
    public bool IsDangerous { get; init; }
}