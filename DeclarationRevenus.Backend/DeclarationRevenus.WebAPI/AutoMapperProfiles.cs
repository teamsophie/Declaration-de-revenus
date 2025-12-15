using AutoMapper;
using DeclarationRevenus.Core.Entities;
using DeclarationRevenus.WebAPI.DTOs;

namespace DeclarationRevenus.WebAPI;

public class AutoMapperProfiles : Profile
{
    public AutoMapperProfiles()
    {
        // User mappings
        CreateMap<UserForRegisterDto, User>();
        // AutoMapper mappe automatiquement les propriétés avec le même nom
        // On spécifie seulement NomComplet car c'est une propriété calculée
        CreateMap<User, UserForListDto>()
            .ForMember(dest => dest.NomComplet, opt => opt.MapFrom(src => src.NomComplet));

        // Declaration mappings
        CreateMap<DeclarationForCreateDto, Declaration>();
        CreateMap<Declaration, DeclarationForListDto>()
            .ForMember(dest => dest.RevenusTotal, opt => opt.MapFrom(src => src.RevenusTotal));
        CreateMap<Declaration, DeclarationForDetailedDto>()
            .ForMember(dest => dest.RevenusTotal, opt => opt.MapFrom(src => src.RevenusTotal))
            .ForMember(dest => dest.DeductionsTotal, opt => opt.MapFrom(src => src.DeductionsTotal))
            .ForMember(dest => dest.RevenuImposable, opt => opt.MapFrom(src => src.RevenuImposable));

        // AvisCotisation mappings
        CreateMap<AvisCotisation, AvisCotisationForListDto>()
            .ForMember(dest => dest.Prenom, opt => opt.MapFrom(src => src.Declaration != null ? src.Declaration.Prenom : string.Empty))
            .ForMember(dest => dest.Nom, opt => opt.MapFrom(src => src.Declaration != null ? src.Declaration.Nom : string.Empty))
            .ForMember(dest => dest.NAS, opt => opt.MapFrom(src => src.Declaration != null ? src.Declaration.NAS : string.Empty))
            .ForMember(dest => dest.DateNaissance, opt => opt.MapFrom(src => src.Declaration != null ? src.Declaration.DateNaissance : DateTime.MinValue))
            .ForMember(dest => dest.Adresse, opt => opt.MapFrom(src => src.Declaration != null ? src.Declaration.Adresse : string.Empty))
            .ForMember(dest => dest.Ville, opt => opt.MapFrom(src => src.Declaration != null ? src.Declaration.Ville : string.Empty))
            .ForMember(dest => dest.CodePostal, opt => opt.MapFrom(src => src.Declaration != null ? src.Declaration.CodePostal : string.Empty))
            .ForMember(dest => dest.Courriel, opt => opt.MapFrom(src => src.Declaration != null ? src.Declaration.Courriel : string.Empty));

        // PieceJustificative mappings
        CreateMap<PieceJustificative, PieceJustificativeForListDto>();
    }
}

