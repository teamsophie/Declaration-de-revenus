using DeclarationRevenus.Core.Entities;
using DeclarationRevenus.SharedKernel.Interfaces;

namespace DeclarationRevenus.Core.Interfaces;

public interface IAvisCotisationRepository : IAsyncRepository<AvisCotisation>
{
    Task<IReadOnlyList<AvisCotisation>> GetByDeclarationIdAsync(int declarationId);
    Task<IReadOnlyList<AvisCotisation>> GetByUserIdAsync(int userId);
}

