namespace DeclarationRevenus.WebAPI.DTOs;

public class DeclarationForDetailedDto
{
    public int Id { get; set; }
    public int UserId { get; set; }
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
    public decimal RevenusEmploi { get; set; }
    public decimal ImpotRetenu { get; set; }
    public decimal RevenusInvestissement { get; set; }
    public decimal RevenusAutres { get; set; }
    public decimal RPA { get; set; }
    public decimal FraisMedicaux { get; set; }
    public decimal Dons { get; set; }
    public decimal AutresDepenses { get; set; }
    public string Statut { get; set; } = string.Empty;
    public string EtatTraitement { get; set; } = string.Empty;
    public decimal RevenusTotal { get; set; }
    public decimal DeductionsTotal { get; set; }
    public decimal RevenuImposable { get; set; }
    public DateTime DateCreation { get; set; }
    public DateTime DateModification { get; set; }
    public DateTime? DateSoumission { get; set; }
    public List<PieceJustificativeForListDto> PiecesJustificatives { get; set; } = new();
    public List<AvisCotisationForListDto> AvisCotisations { get; set; } = new();
}

