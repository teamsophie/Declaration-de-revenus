using DeclarationRevenus.Core.Entities;
using DeclarationRevenus.SharedKernel.Interfaces;

namespace DeclarationRevenus.Core.Interfaces;

public interface IUserRepository : IAsyncRepository<User>
{
    Task<User?> GetByCourrielAsync(string courriel);
    Task<User?> GetByNASAsync(string nas);
    Task<bool> ExistsByCourrielAsync(string courriel);
    Task<bool> ExistsByNASAsync(string nas);
}

