using DeclarationRevenus.SharedKernel;
using DeclarationRevenus.SharedKernel.Interfaces;

namespace DeclarationRevenus.Core.Entities;

/// <summary>
/// Entité représentant un utilisateur du système
/// </summary>
public class User : BaseEntity, IAggregateRoot
{
    public string Prenom { get; set; } = string.Empty;
    public string Nom { get; set; } = string.Empty;
    public string NAS { get; set; } = string.Empty; // Numéro d'assurance sociale
    public DateTime DateNaissance { get; set; }
    public string Courriel { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty; // Hash du mot de passe
    public string Adresse { get; set; } = string.Empty;
    public string Ville { get; set; } = string.Empty;
    public string CodePostal { get; set; } = string.Empty;
    public string Telephone { get; set; } = string.Empty;
    public string Citoyennete { get; set; } = string.Empty;
    public DateTime DateInscription { get; set; } = DateTime.UtcNow;

    // Navigation properties
    public virtual ICollection<Declaration> Declarations { get; set; } = new List<Declaration>();

    public string NomComplet => $"{Prenom} {Nom}";
}

