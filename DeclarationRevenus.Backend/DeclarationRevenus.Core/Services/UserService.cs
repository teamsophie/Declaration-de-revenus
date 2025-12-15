using DeclarationRevenus.Core.Entities;
using DeclarationRevenus.Core.Interfaces;
using DeclarationRevenus.SharedKernel.Exceptions;
using System.Security.Cryptography;
using System.Text;

namespace DeclarationRevenus.Core.Services;

public class UserService : IUserService
{
    private readonly IUserRepository _userRepository;

    public UserService(IUserRepository userRepository)
    {
        _userRepository = userRepository;
    }

    public async Task<User?> GetUserByIdAsync(int id)
    {
        return await _userRepository.GetByIdAsync(id);
    }

    public async Task<User?> GetUserByCourrielAsync(string courriel)
    {
        return await _userRepository.GetByCourrielAsync(courriel);
    }

    public async Task<User> RegisterAsync(User user, string password)
    {
        // Vérifier si l'utilisateur existe déjà
        if (await _userRepository.ExistsByCourrielAsync(user.Courriel))
        {
            throw new BadRequestException("Un compte avec cet courriel existe déjà");
        }

        if (await _userRepository.ExistsByNASAsync(user.NAS))
        {
            throw new BadRequestException("Un compte avec ce NAS existe déjà");
        }

        // Hasher le mot de passe
        user.PasswordHash = await HashPasswordAsync(password);
        user.DateInscription = DateTime.UtcNow;

        return await _userRepository.AddAsync(user);
    }

    public async Task<User?> LoginAsync(string courriel, string password)
    {
        var user = await _userRepository.GetByCourrielAsync(courriel);
        if (user == null)
        {
            return null;
        }

        if (await VerifyPasswordAsync(password, user.PasswordHash))
        {
            return user;
        }

        return null;
    }

    public async Task<bool> VerifyPasswordAsync(string password, string passwordHash)
    {
        // Hash simple pour l'exemple (en production, utiliser BCrypt ou Argon2)
        var hash = await HashPasswordAsync(password);
        return hash == passwordHash;
    }

    public async Task<string> HashPasswordAsync(string password)
    {
        // Hash simple SHA256 pour l'exemple
        // En production, utiliser BCrypt.Net ou Argon2
        using var sha256 = SHA256.Create();
        var bytes = Encoding.UTF8.GetBytes(password);
        var hash = sha256.ComputeHash(bytes);
        return Convert.ToBase64String(hash);
    }
}

