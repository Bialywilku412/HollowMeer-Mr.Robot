using Hollowmeer.Api.Models;

namespace Hollowmeer.Api.Repositories;

public interface IUserRepository : IRepository<User>
{
    Task<User?> GetByUsernameAsync(string username);
}