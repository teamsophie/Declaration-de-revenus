using AutoMapper;
using DeclarationRevenus.Core.Interfaces;
using DeclarationRevenus.WebAPI.DTOs;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace DeclarationRevenus.WebAPI.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class AvisCotisationsController : ControllerBase
{
    private readonly IAvisCotisationRepository _avisCotisationRepository;
    private readonly IMapper _mapper;

    public AvisCotisationsController(IAvisCotisationRepository avisCotisationRepository, IMapper mapper)
    {
        _avisCotisationRepository = avisCotisationRepository;
        _mapper = mapper;
    }

    [HttpGet("declaration/{declarationId}")]
    public async Task<IActionResult> GetAvisByDeclaration(int declarationId)
    {
        var avis = await _avisCotisationRepository.GetByDeclarationIdAsync(declarationId);
        var avisToReturn = _mapper.Map<IEnumerable<AvisCotisationForListDto>>(avis);
        
        // S'assurer que les informations du contribuable sont bien mappées
        foreach (var avisDto in avisToReturn)
        {
            if (string.IsNullOrEmpty(avisDto.Prenom) && string.IsNullOrEmpty(avisDto.Nom))
            {
                var avisEntity = avis.FirstOrDefault(a => a.Id == avisDto.Id);
                if (avisEntity?.Declaration != null)
                {
                    avisDto.Prenom = avisEntity.Declaration.Prenom;
                    avisDto.Nom = avisEntity.Declaration.Nom;
                    avisDto.NAS = avisEntity.Declaration.NAS;
                    avisDto.DateNaissance = avisEntity.Declaration.DateNaissance;
                    avisDto.Adresse = avisEntity.Declaration.Adresse;
                    avisDto.Ville = avisEntity.Declaration.Ville;
                    avisDto.CodePostal = avisEntity.Declaration.CodePostal;
                    avisDto.Courriel = avisEntity.Declaration.Courriel;
                }
            }
        }
        
        return Ok(avisToReturn);
    }

    [HttpGet("user/{userId}")]
    public async Task<IActionResult> GetAvisByUser(int userId)
    {
        var avis = await _avisCotisationRepository.GetByUserIdAsync(userId);
        var avisToReturn = _mapper.Map<IEnumerable<AvisCotisationForListDto>>(avis);
        
        // Debug: vérifier que les informations du contribuable sont bien mappées
        foreach (var avisDto in avisToReturn)
        {
            if (string.IsNullOrEmpty(avisDto.Prenom) && string.IsNullOrEmpty(avisDto.Nom))
            {
                // Si les informations ne sont pas présentes, essayer de les récupérer depuis la déclaration
                var avisEntity = avis.FirstOrDefault(a => a.Id == avisDto.Id);
                if (avisEntity?.Declaration != null)
                {
                    avisDto.Prenom = avisEntity.Declaration.Prenom;
                    avisDto.Nom = avisEntity.Declaration.Nom;
                    avisDto.NAS = avisEntity.Declaration.NAS;
                    avisDto.DateNaissance = avisEntity.Declaration.DateNaissance;
                    avisDto.Adresse = avisEntity.Declaration.Adresse;
                    avisDto.Ville = avisEntity.Declaration.Ville;
                    avisDto.CodePostal = avisEntity.Declaration.CodePostal;
                    avisDto.Courriel = avisEntity.Declaration.Courriel;
                }
            }
        }
        
        return Ok(avisToReturn);
    }
}

