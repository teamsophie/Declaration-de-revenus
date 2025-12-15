namespace DeclarationRevenus.WebAPI.DTOs;

public class PieceJustificativeForListDto
{
    public int Id { get; set; }
    public string NomFichier { get; set; } = string.Empty;
    public string TypeFichier { get; set; } = string.Empty;
    public long TailleFichier { get; set; }
    public string Description { get; set; } = string.Empty;
    public DateTime DateAjout { get; set; }
}

