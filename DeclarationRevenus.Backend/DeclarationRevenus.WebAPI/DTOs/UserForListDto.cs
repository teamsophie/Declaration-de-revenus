namespace DeclarationRevenus.WebAPI.DTOs;

public class UserForListDto
{
    public int Id { get; set; }
    public string Prenom { get; set; } = string.Empty;
    public string Nom { get; set; } = string.Empty;
    public string NAS { get; set; } = string.Empty;
    public DateTime DateNaissance { get; set; }
    public string Courriel { get; set; } = string.Empty;
    public string NomComplet { get; set; } = string.Empty;
    public DateTime DateInscription { get; set; }
}

