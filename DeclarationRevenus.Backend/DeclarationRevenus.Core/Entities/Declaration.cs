using DeclarationRevenus.SharedKernel;
using DeclarationRevenus.SharedKernel.Interfaces;
using System.ComponentModel.DataAnnotations.Schema;

namespace DeclarationRevenus.Core.Entities;

/// <summary>
/// Entité représentant une déclaration de revenus
/// </summary>
public class Declaration : BaseEntity, IAggregateRoot
{
    public int UserId { get; set; }

    // Informations personnelles (peuvent différer de l'utilisateur)
    public string Prenom { get; set; } = string.Empty;
    public string Nom { get; set; } = string.Empty;
    public string NAS { get; set; } = string.Empty;
    public DateTime DateNaissance { get; set; }
    public string Adresse { get; set; } = string.Empty;
    public string Ville { get; set; } = string.Empty;
    public string CodePostal { get; set; } = string.Empty;
    public string Telephone { get; set; } = string.Empty;
    public string Courriel { get; set; } = string.Empty;
    public string Citoyennete { get; set; } = string.Empty;

    // Revenus
    public decimal RevenusEmploi { get; set; } = 0;
    public decimal ImpotRetenu { get; set; } = 0;
    public decimal RevenusInvestissement { get; set; } = 0;
    public decimal RevenusAutres { get; set; } = 0;

    // Déductions
    public decimal RPA { get; set; } = 0; // Régime de pension agréé
    public decimal FraisMedicaux { get; set; } = 0;
    public decimal Dons { get; set; } = 0;
    public decimal AutresDepenses { get; set; } = 0;

    // Statut et dates
    public string Statut { get; set; } = "brouillon"; // brouillon, soumise, traitee
    public string EtatTraitement { get; set; } = "brouillon"; // brouillon, validee_automatiquement, en_revision
    public DateTime DateCreation { get; set; } = DateTime.UtcNow;
    public DateTime DateModification { get; set; } = DateTime.UtcNow;
    public DateTime? DateSoumission { get; set; }

    // Navigation properties
    public virtual User? User { get; set; }
    public virtual ICollection<PieceJustificative> PiecesJustificatives { get; set; } = new List<PieceJustificative>();
    public virtual ICollection<AvisCotisation> AvisCotisations { get; set; } = new List<AvisCotisation>();

    // Propriétés calculées
    [NotMapped]
    public decimal RevenusTotal => RevenusEmploi + RevenusInvestissement + RevenusAutres;

    [NotMapped]
    public decimal DeductionsTotal => RPA + FraisMedicaux + Dons + AutresDepenses;

    [NotMapped]
    public decimal RevenuImposable => RevenusTotal - DeductionsTotal;

    /// <summary>
    /// Calcule une estimation simplifiée de l'impôt (taux de 15%)
    /// </summary>
    public decimal CalculerEstimationImpot()
    {
        return RevenuImposable * 0.15m;
    }

    /// <summary>
    /// Valide la déclaration et retourne les erreurs éventuelles
    /// </summary>
    public List<string> Valider()
    {
        var errors = new List<string>();

        if (string.IsNullOrWhiteSpace(Adresse) || string.IsNullOrWhiteSpace(Ville) || string.IsNullOrWhiteSpace(CodePostal))
        {
            errors.Add("Adresse incomplète");
        }

        if (string.IsNullOrWhiteSpace(Courriel) || !Courriel.Contains('@'))
        {
            errors.Add("Courriel invalide");
        }

        if (RevenusEmploi < 0 || RevenusInvestissement < 0 || RevenusAutres < 0)
        {
            errors.Add("Les revenus ne peuvent pas être négatifs");
        }

        if (RPA < 0 || FraisMedicaux < 0 || Dons < 0 || AutresDepenses < 0)
        {
            errors.Add("Les déductions ne peuvent pas être négatives");
        }

        return errors;
    }

    /// <summary>
    /// Marque la déclaration comme soumise
    /// </summary>
    public void Soumettre()
    {
        Statut = "soumise";
        DateSoumission = DateTime.UtcNow;
        DateModification = DateTime.UtcNow;

        var errors = Valider();
        EtatTraitement = errors.Count == 0 ? "validee_automatiquement" : "en_revision";
    }
}

