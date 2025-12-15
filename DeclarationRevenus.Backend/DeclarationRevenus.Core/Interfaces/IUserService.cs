using DeclarationRevenus.Core.Entities;

namespace DeclarationRevenus.Core.Interfaces;

public interface IUserService
{
    Task<User?> GetUserByIdAsync(int id);
    Task<User?> GetUserByCourrielAsync(string courriel);
    Task<User> RegisterAsync(User user, string password);
    Task<User?> LoginAsync(string courriel, string password);
    Task<bool> VerifyPasswordAsync(string password, string passwordHash);
    Task<string> HashPasswordAsync(string password);
}

