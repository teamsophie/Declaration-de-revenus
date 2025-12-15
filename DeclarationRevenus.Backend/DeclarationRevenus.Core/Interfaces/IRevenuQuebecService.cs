using DeclarationRevenus.Core.Entities;

namespace DeclarationRevenus.Core.Interfaces;

/// <summary>
/// Interface pour le service de vérification avec la base de données Revenu Québec
/// </summary>
public interface IRevenuQuebecService
{
    /// <summary>
    /// Vérifie si les renseignements sur les revenus déclarés sont valides
    /// Retourne true si les données concordent, false s'il y a des incohérences
    /// </summary>
    Task<bool> VerifierRevenusAsync(Declaration declaration);
    
    /// <summary>
    /// Retourne la liste des incohérences détectées
    /// </summary>
    Task<List<string>> ObtenirIncoherencesAsync(Declaration declaration);
}

