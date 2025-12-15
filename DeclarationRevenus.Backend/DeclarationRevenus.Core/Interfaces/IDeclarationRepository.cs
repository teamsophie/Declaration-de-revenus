using DeclarationRevenus.Core.Entities;
using DeclarationRevenus.SharedKernel.Interfaces;

namespace DeclarationRevenus.Core.Interfaces;

public interface IDeclarationRepository : IAsyncRepository<Declaration>
{
    Task<Declaration?> GetByIdWithDetailsAsync(int id);
    Task<IReadOnlyList<Declaration>> GetByUserIdAsync(int userId);
    Task<IReadOnlyList<Declaration>> GetByUserIdAndStatutAsync(int userId, string statut);
}

