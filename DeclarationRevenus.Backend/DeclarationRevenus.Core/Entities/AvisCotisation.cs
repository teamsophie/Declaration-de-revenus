using DeclarationRevenus.SharedKernel;
using DeclarationRevenus.SharedKernel.Interfaces;

namespace DeclarationRevenus.Core.Entities;

/// <summary>
/// Entité représentant un avis de cotisation généré pour une déclaration
/// </summary>
public class AvisCotisation : BaseEntity, IAggregateRoot
{
    public int DeclarationId { get; set; }
    public int Annee { get; set; }
    public string Type { get; set; } = string.Empty; // automatise, personnalise
    public string Statut { get; set; } = string.Empty; // traite, en_revision
    public string NumeroReference { get; set; } = string.Empty; // AV-XXXXXXXX

    // Montants
    public decimal RevenusTotal { get; set; }
    public decimal ImpotsCalcules { get; set; }
    public decimal MontantAPayer { get; set; }
    public decimal Remboursement { get; set; }

    // Informations supplémentaires
    public string Description { get; set; } = string.Empty;
    public string? SectionExplicative { get; set; }
    public List<string> Motifs { get; set; } = new List<string>();

    public DateTime Date { get; set; } = DateTime.UtcNow;

    // Navigation property
    public virtual Declaration? Declaration { get; set; }
}

