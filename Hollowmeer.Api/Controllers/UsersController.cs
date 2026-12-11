
using System.Security.Claims;
using Hollowmeer.Api.Dtos;
using Hollowmeer.Api.Repositories;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Hollowmeer.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class UsersController : ControllerBase
{
    private readonly IUserRepository _users;
    private readonly IWebHostEnvironment _environment;

    private const long MaxFileSize = 5 * 1024 * 1024;

    private static readonly string[] AllowedExtensions =
    {
        ".jpg", ".jpeg", ".png", ".webp"
    };

    public UsersController(
        IUserRepository users,
        IWebHostEnvironment environment)
    {
        _users = users;
        _environment = environment;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<UserDto>>> GetAll()
    {
        var users = await _users.GetAllAsync();

        return Ok(users.Select(ToDto));
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<UserDto>> GetById(int id)
    {
        var user = await _users.GetByIdAsync(id);

        if (user is null)
            return NotFound();

        return Ok(ToDto(user));
    }

    [HttpGet("me")]
    public async Task<ActionResult<UserDto>> GetMe()
    {
        var userId = GetCurrentUserId();

        if (userId is null)
            return Unauthorized();

        var user = await _users.GetByIdAsync(userId.Value);

        if (user is null)
            return NotFound();

        return Ok(ToDto(user));
    }

    [HttpPut("me")]
    public async Task<ActionResult<UserDto>> UpdateMe(
        [FromBody] UpdateProfileRequest request)
    {
        var userId = GetCurrentUserId();

        if (userId is null)
            return Unauthorized();

        var user = await _users.GetByIdAsync(userId.Value);

        if (user is null)
            return NotFound();

        var username = request.Username.Trim();

        if (username.Length < 3 || username.Length > 30)
            return BadRequest("Username must be between 3 and 30 characters.");

        var existingUser = await _users.GetByUsernameAsync(username);

        if (existingUser is not null && existingUser.Id != user.Id)
            return Conflict("That username is already taken.");

        user.Username = username;

        await _users.SaveChangesAsync();

        return Ok(ToDto(user));
    }

    [HttpPost("me/profile-picture")]
    [RequestSizeLimit(MaxFileSize)]
    public async Task<ActionResult<UserDto>> UploadProfilePicture(
        [FromForm] IFormFile file)
    {
        var userId = GetCurrentUserId();

        if (userId is null)
            return Unauthorized();

        var user = await _users.GetByIdAsync(userId.Value);

        if (user is null)
            return NotFound();

        if (file is null || file.Length == 0)
            return BadRequest("Please select an image.");

        if (file.Length > MaxFileSize)
            return BadRequest("The image must be smaller than 5 MB.");

        var extension = Path.GetExtension(file.FileName).ToLowerInvariant();

        if (!AllowedExtensions.Contains(extension))
            return BadRequest("Only JPG, PNG and WEBP images are allowed.");

        if (!file.ContentType.StartsWith("image/", StringComparison.OrdinalIgnoreCase))
            return BadRequest("The uploaded file must be an image.");

        var uploadsFolder = GetUploadsFolder();

        Directory.CreateDirectory(uploadsFolder);

        var fileName = $"{Guid.NewGuid()}{extension}";
        var filePath = Path.Combine(uploadsFolder, fileName);

        await using (var stream = new FileStream(filePath, FileMode.Create))
        {
            await file.CopyToAsync(stream);
        }

        DeleteProfilePictureFile(user.ProfilePictureUrl);

        user.ProfilePictureUrl = $"/uploads/profiles/{fileName}";

        await _users.SaveChangesAsync();

        return Ok(ToDto(user));
    }

    [HttpDelete("me/profile-picture")]
    public async Task<IActionResult> RemoveProfilePicture()
    {
        var userId = GetCurrentUserId();

        if (userId is null)
            return Unauthorized();

        var user = await _users.GetByIdAsync(userId.Value);

        if (user is null)
            return NotFound();

        DeleteProfilePictureFile(user.ProfilePictureUrl);

        user.ProfilePictureUrl = null;

        await _users.SaveChangesAsync();

        return NoContent();
    }

    private int? GetCurrentUserId()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)
            ?? User.FindFirstValue("sub");

        return int.TryParse(userId, out var id) ? id : null;
    }

    private static UserDto ToDto(Models.User user)
    {
        return new UserDto
        {
            Id = user.Id,
            Username = user.Username,
            Role = user.Role,
            ProfilePictureUrl = user.ProfilePictureUrl
        };
    }

    private string GetUploadsFolder()
    {
        var webRoot = _environment.WebRootPath
            ?? Path.Combine(_environment.ContentRootPath, "wwwroot");

        return Path.Combine(webRoot, "uploads", "profiles");
    }

    private void DeleteProfilePictureFile(string? pictureUrl)
    {
        if (string.IsNullOrWhiteSpace(pictureUrl))
            return;

        const string prefix = "/uploads/profiles/";

        if (!pictureUrl.StartsWith(prefix, StringComparison.Ordinal))
            return;

        var fileName = Path.GetFileName(pictureUrl);

        if (string.IsNullOrWhiteSpace(fileName))
            return;

        var filePath = Path.Combine(GetUploadsFolder(), fileName);

        if (System.IO.File.Exists(filePath))
            System.IO.File.Delete(filePath);
    }

    public record UpdateProfileRequest(string Username);
}
