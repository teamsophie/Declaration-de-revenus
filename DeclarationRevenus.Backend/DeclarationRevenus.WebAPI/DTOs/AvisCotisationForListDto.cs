namespace DeclarationRevenus.WebAPI.DTOs;

public class AvisCotisationForListDto
{
    public int Id { get; set; }
    public int DeclarationId { get; set; }
    public int Annee { get; set; }
    public string Type { get; set; } = string.Empty;
    public string Statut { get; set; } = string.Empty;
    public string NumeroReference { get; set; } = string.Empty;
    public decimal RevenusTotal { get; set; }
    public decimal ImpotsCalcules { get; set; }
    public decimal MontantAPayer { get; set; }
    public decimal Remboursement { get; set; }
    public string Description { get; set; } = string.Empty;
    public DateTime Date { get; set; }
    
    // Informations du contribuable
    public string Prenom { get; set; } = string.Empty;
    public string Nom { get; set; } = string.Empty;
    public string NAS { get; set; } = string.Empty;
    public DateTime DateNaissance { get; set; }
    public string Adresse { get; set; } = string.Empty;
    public string Ville { get; set; } = string.Empty;
    public string CodePostal { get; set; } = string.Empty;
    public string Courriel { get; set; } = string.Empty;
    public string? SectionExplicative { get; set; }
    public List<string> Motifs { get; set; } = new List<string>();
}

