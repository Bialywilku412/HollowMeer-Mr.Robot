using Hollowmeer.Api.Dtos;

namespace Hollowmeer.Api.Services;

public interface IAuthService
{
    Task RegisterAsync(RegisterUserDto dto);
    Task<AuthResponseDto> LoginAsync(LoginUserDto dto);
}