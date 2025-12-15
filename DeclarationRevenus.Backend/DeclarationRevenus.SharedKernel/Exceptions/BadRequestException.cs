namespace DeclarationRevenus.SharedKernel.Exceptions;

/// <summary>
/// Exception levée pour une requête invalide
/// </summary>
public class BadRequestException : Exception
{
    public BadRequestException(string message) : base(message)
    {
    }
}

