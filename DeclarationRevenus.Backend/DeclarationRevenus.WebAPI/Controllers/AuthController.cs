using AutoMapper;
using DeclarationRevenus.Core.Entities;
using DeclarationRevenus.Core.Interfaces;
using DeclarationRevenus.WebAPI.DTOs;
using Microsoft.AspNetCore.Mvc;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.IdentityModel.Tokens;

namespace DeclarationRevenus.WebAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IUserService _userService;
    private readonly IConfiguration _configuration;
    private readonly IMapper _mapper;

    public AuthController(IUserService userService, IConfiguration configuration, IMapper mapper)
    {
        _userService = userService;
        _configuration = configuration;
        _mapper = mapper;
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register(UserForRegisterDto userForRegisterDto)
    {
        // Laisser le middleware gérer les exceptions
        var user = _mapper.Map<User>(userForRegisterDto);
        var registeredUser = await _userService.RegisterAsync(user, userForRegisterDto.Password);

        var userToReturn = _mapper.Map<UserForListDto>(registeredUser);
        var token = GenerateJwtToken(registeredUser);

        return Ok(new
        {
            token,
            user = userToReturn
        });
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login(UserForLoginDto userForLoginDto)
    {
        var user = await _userService.LoginAsync(userForLoginDto.Courriel, userForLoginDto.Password);

        if (user == null)
        {
            return Unauthorized("Courriel ou mot de passe incorrect");
        }

        var userToReturn = _mapper.Map<UserForListDto>(user);
        
        var token = GenerateJwtToken(user);

        return Ok(new
        {
            token,
            user = userToReturn
        });
    }

    private string GenerateJwtToken(User user)
    {
        var claims = new[]
        {
            new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new Claim(ClaimTypes.Name, user.Courriel),
            new Claim(ClaimTypes.Email, user.Courriel)
        };

        var key = new SymmetricSecurityKey(Encoding.ASCII
            .GetBytes(_configuration.GetSection("AppSettings:Token").Value!));

        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256Signature);

        var tokenDescriptor = new SecurityTokenDescriptor
        {
            Subject = new ClaimsIdentity(claims),
            Expires = DateTime.Now.AddDays(1),
            SigningCredentials = creds
        };

        var tokenHandler = new JwtSecurityTokenHandler();
        var token = tokenHandler.CreateToken(tokenDescriptor);

        return tokenHandler.WriteToken(token);
    }
}

