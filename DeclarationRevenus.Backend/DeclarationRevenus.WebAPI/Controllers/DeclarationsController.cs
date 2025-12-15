using AutoMapper;
using DeclarationRevenus.Core.Interfaces;
using DeclarationRevenus.WebAPI.DTOs;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace DeclarationRevenus.WebAPI.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class DeclarationsController : ControllerBase
{
    private readonly IDeclarationService _declarationService;
    private readonly IMapper _mapper;

    public DeclarationsController(IDeclarationService declarationService, IMapper mapper)
    {
        _declarationService = declarationService;
        _mapper = mapper;
    }

    [HttpGet]
    public async Task<IActionResult> GetDeclarations([FromQuery] int userId)
    {
        var declarations = await _declarationService.GetDeclarationsByUserIdAsync(userId);
        var declarationsToReturn = _mapper.Map<IEnumerable<DeclarationForListDto>>(declarations);
        return Ok(declarationsToReturn);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetDeclaration(int id)
    {
        var declaration = await _declarationService.GetDeclarationByIdAsync(id);
        if (declaration == null)
        {
            return NotFound();
        }

        var declarationToReturn = _mapper.Map<DeclarationForDetailedDto>(declaration);
        return Ok(declarationToReturn);
    }

    [HttpPost]
    public async Task<IActionResult> CreateDeclaration(DeclarationForCreateDto declarationForCreateDto)
    {
        var declaration = _mapper.Map<Core.Entities.Declaration>(declarationForCreateDto);
        var createdDeclaration = await _declarationService.CreateDeclarationAsync(declaration);
        var declarationToReturn = _mapper.Map<DeclarationForDetailedDto>(createdDeclaration);
        return CreatedAtAction(nameof(GetDeclaration), new { id = createdDeclaration.Id }, declarationToReturn);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateDeclaration(int id, DeclarationForCreateDto declarationForCreateDto)
    {
        var declaration = _mapper.Map<Core.Entities.Declaration>(declarationForCreateDto);
        declaration.Id = id;
        var updatedDeclaration = await _declarationService.UpdateDeclarationAsync(declaration);
        var declarationToReturn = _mapper.Map<DeclarationForDetailedDto>(updatedDeclaration);
        return Ok(declarationToReturn);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteDeclaration(int id)
    {
        await _declarationService.DeleteDeclarationAsync(id);
        return NoContent();
    }

    [HttpPost("{id}/soumettre")]
    public async Task<IActionResult> SoumettreDeclaration(int id)
    {
        var declaration = await _declarationService.SoumettreDeclarationAsync(id);
        var declarationToReturn = _mapper.Map<DeclarationForDetailedDto>(declaration);
        return Ok(declarationToReturn);
    }
}

