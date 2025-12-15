namespace DeclarationRevenus.WebAPI.DTOs;

public class DeclarationForListDto
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public string Prenom { get; set; } = string.Empty;
    public string Nom { get; set; } = string.Empty;
    public string NAS { get; set; } = string.Empty;
    public string Statut { get; set; } = string.Empty;
    public string EtatTraitement { get; set; } = string.Empty;
    public decimal RevenusTotal { get; set; }
    public DateTime DateCreation { get; set; }
    public DateTime DateModification { get; set; }
    public DateTime? DateSoumission { get; set; }
}

