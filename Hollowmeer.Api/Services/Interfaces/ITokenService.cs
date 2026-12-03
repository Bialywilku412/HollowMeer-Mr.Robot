using Hollowmeer.Api.Models;

namespace Hollowmeer.Api.Services;

public interface ITokenService
{
    string CreateToken(User user);
}