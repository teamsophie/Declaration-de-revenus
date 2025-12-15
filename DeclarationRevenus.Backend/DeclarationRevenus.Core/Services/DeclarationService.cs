using DeclarationRevenus.Core.Entities;
using DeclarationRevenus.Core.Interfaces;
using DeclarationRevenus.SharedKernel.Exceptions;

namespace DeclarationRevenus.Core.Services;

public class DeclarationService : IDeclarationService
{
    private readonly IDeclarationRepository _declarationRepository;
    private readonly IAvisCotisationRepository _avisCotisationRepository;
    private readonly IUserRepository _userRepository;

    public DeclarationService(
        IDeclarationRepository declarationRepository,
        IAvisCotisationRepository avisCotisationRepository,
        IUserRepository userRepository)
    {
        _declarationRepository = declarationRepository;
        _avisCotisationRepository = avisCotisationRepository;
        _userRepository = userRepository;
    }

    public async Task<Declaration?> GetDeclarationByIdAsync(int id)
    {
        return await _declarationRepository.GetByIdWithDetailsAsync(id);
    }

    public async Task<IReadOnlyList<Declaration>> GetDeclarationsByUserIdAsync(int userId)
    {
        return await _declarationRepository.GetByUserIdAsync(userId);
    }

    public async Task<Declaration> CreateDeclarationAsync(Declaration declaration)
    {
        // Vérifier que l'utilisateur existe
        var user = await _userRepository.GetByIdAsync(declaration.UserId);
        if (user == null)
        {
            throw new NotFoundException(nameof(User), declaration.UserId);
        }

        declaration.DateCreation = DateTime.UtcNow;
        declaration.DateModification = DateTime.UtcNow;
        declaration.Statut = "brouillon";
        declaration.EtatTraitement = "brouillon";

        return await _declarationRepository.AddAsync(declaration);
    }

    public async Task<Declaration> UpdateDeclarationAsync(Declaration declaration)
    {
        var existing = await _declarationRepository.GetByIdAsync(declaration.Id);
        if (existing == null)
        {
            throw new NotFoundException(nameof(Declaration), declaration.Id);
        }

        declaration.DateModification = DateTime.UtcNow;
        await _declarationRepository.UpdateAsync(declaration);
        return await _declarationRepository.GetByIdWithDetailsAsync(declaration.Id) 
            ?? throw new NotFoundException(nameof(Declaration), declaration.Id);
    }

    public async Task DeleteDeclarationAsync(int id)
    {
        var declaration = await _declarationRepository.GetByIdAsync(id);
        if (declaration == null)
        {
            throw new NotFoundException(nameof(Declaration), id);
        }

        await _declarationRepository.DeleteAsync(declaration);
    }

    public async Task<Declaration> SoumettreDeclarationAsync(int id)
    {
        var declaration = await _declarationRepository.GetByIdWithDetailsAsync(id);
        if (declaration == null)
        {
            throw new NotFoundException(nameof(Declaration), id);
        }

        if (declaration.Statut == "soumise")
        {
            throw new BadRequestException("Cette déclaration a déjà été soumise");
        }

        declaration.Soumettre();
        await _declarationRepository.UpdateAsync(declaration);

        // Générer l'avis de cotisation
        await GenererAvisCotisationAsync(id);

        return await _declarationRepository.GetByIdWithDetailsAsync(id) 
            ?? throw new NotFoundException(nameof(Declaration), id);
    }

    public async Task<AvisCotisation> GenererAvisCotisationAsync(int declarationId)
    {
        var declaration = await _declarationRepository.GetByIdWithDetailsAsync(declarationId);
        if (declaration == null)
        {
            throw new NotFoundException(nameof(Declaration), declarationId);
        }

        var errors = declaration.Valider();
        var annee = DateTime.UtcNow.Year;
        var estimationImpot = declaration.CalculerEstimationImpot();
        var montantAPayer = estimationImpot > declaration.ImpotRetenu 
            ? estimationImpot - declaration.ImpotRetenu 
            : 0;
        var remboursement = declaration.ImpotRetenu > estimationImpot 
            ? declaration.ImpotRetenu - estimationImpot 
            : 0;

        var avis = new AvisCotisation
        {
            DeclarationId = declarationId,
            Annee = annee,
            Type = errors.Count == 0 ? "automatise" : "personnalise",
            Statut = errors.Count == 0 ? "traite" : "en_revision",
            NumeroReference = $"AV-{DateTime.UtcNow:yyyyMMddHHmmss}",
            RevenusTotal = declaration.RevenusTotal,
            ImpotsCalcules = estimationImpot,
            MontantAPayer = montantAPayer,
            Remboursement = remboursement,
            Description = "Avis de cotisation généré automatiquement.",
            SectionExplicative = errors.Count > 0 ? "Erreurs ou incohérences détectées :\n" + string.Join("\n", errors) : null,
            Motifs = errors,
            Date = DateTime.UtcNow
        };

        return await _avisCotisationRepository.AddAsync(avis);
    }
}

