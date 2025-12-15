using DeclarationRevenus.Core.Entities;

namespace DeclarationRevenus.Core.Interfaces;

public interface IDeclarationService
{
    Task<Declaration?> GetDeclarationByIdAsync(int id);
    Task<IReadOnlyList<Declaration>> GetDeclarationsByUserIdAsync(int userId);
    Task<Declaration> CreateDeclarationAsync(Declaration declaration);
    Task<Declaration> UpdateDeclarationAsync(Declaration declaration);
    Task DeleteDeclarationAsync(int id);
    Task<Declaration> SoumettreDeclarationAsync(int id);
    Task<AvisCotisation> GenererAvisCotisationAsync(int declarationId);
}

