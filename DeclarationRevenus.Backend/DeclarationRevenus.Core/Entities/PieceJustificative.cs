using DeclarationRevenus.SharedKernel;

namespace DeclarationRevenus.Core.Entities;

/// <summary>
/// Entité représentant une pièce justificative attachée à une déclaration
/// </summary>
public class PieceJustificative : BaseEntity
{
    public int DeclarationId { get; set; }
    public string NomFichier { get; set; } = string.Empty;
    public string TypeFichier { get; set; } = string.Empty; // PDF, JPG, PNG, etc.
    public long TailleFichier { get; set; } // En bytes
    public string CheminFichier { get; set; } = string.Empty; // Chemin de stockage
    public string Description { get; set; } = string.Empty;
    public DateTime DateAjout { get; set; } = DateTime.UtcNow;

    // Navigation property
    public virtual Declaration? Declaration { get; set; }
}

