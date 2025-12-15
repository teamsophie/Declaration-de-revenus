using DeclarationRevenus.Core.Entities;

namespace DeclarationRevenus.Core.Specifications;

public class DeclarationByUserSpecification : BaseSpecification<Declaration>
{
    public DeclarationByUserSpecification(int userId)
        : base(d => d.UserId == userId)
    {
        AddInclude(d => d.User!);
        AddInclude(d => d.PiecesJustificatives);
        AddInclude(d => d.AvisCotisations);
        ApplyOrderByDescending(d => d.DateCreation);
    }

    public DeclarationByUserSpecification(int userId, string statut)
        : base(d => d.UserId == userId && d.Statut == statut)
    {
        AddInclude(d => d.User!);
        AddInclude(d => d.PiecesJustificatives);
        AddInclude(d => d.AvisCotisations);
        ApplyOrderByDescending(d => d.DateCreation);
    }
}

