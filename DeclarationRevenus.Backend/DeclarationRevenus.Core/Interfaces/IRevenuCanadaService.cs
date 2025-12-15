using DeclarationRevenus.Core.Entities;

namespace DeclarationRevenus.Core.Interfaces;

/// <summary>
/// Interface pour le service de communication avec Revenu Canada
/// </summary>
public interface IRevenuCanadaService
{
    /// <summary>
    /// Vérifie les données de la déclaration avec Revenu Canada
    /// Retourne true si la vérification est réussie, false sinon
    /// </summary>
    Task<bool> VerifierDeclarationAsync(Declaration declaration);
}

