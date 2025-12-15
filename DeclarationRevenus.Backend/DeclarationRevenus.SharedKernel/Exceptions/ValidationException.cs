namespace DeclarationRevenus.SharedKernel.Exceptions;

/// <summary>
/// Exception levée lors d'erreurs de validation
/// </summary>
public class ValidationException : Exception
{
    public IDictionary<string, string[]> Errors { get; }

    public ValidationException() : base("Une ou plusieurs erreurs de validation se sont produites.")
    {
        Errors = new Dictionary<string, string[]>();
    }

    public ValidationException(IDictionary<string, string[]> errors) : this()
    {
        Errors = errors;
    }

    public ValidationException(string property, string error) : this()
    {
        Errors.Add(property, new[] { error });
    }
}

