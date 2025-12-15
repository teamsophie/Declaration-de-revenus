namespace DeclarationRevenus.WebAPI.DTOs;

public class UserForRegisterDto
{
    public string Prenom { get; set; } = string.Empty;
    public string Nom { get; set; } = string.Empty;
    public string NAS { get; set; } = string.Empty;
    public DateTime DateNaissance { get; set; }
    public string Courriel { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
    public string Adresse { get; set; } = string.Empty;
    public string Ville { get; set; } = string.Empty;
    public string CodePostal { get; set; } = string.Empty;
    public string Telephone { get; set; } = string.Empty;
    public string Citoyennete { get; set; } = string.Empty;
}

