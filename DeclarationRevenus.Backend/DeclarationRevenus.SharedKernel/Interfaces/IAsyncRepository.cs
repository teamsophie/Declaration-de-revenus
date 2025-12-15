using DeclarationRevenus.SharedKernel;

namespace DeclarationRevenus.SharedKernel.Interfaces;

/// <summary>
/// Interface générique pour les repositories asynchrones
/// </summary>
public interface IAsyncRepository<T> where T : BaseEntity, IAggregateRoot
{
    Task<T?> GetByIdAsync(int id);
    Task<IReadOnlyList<T>> ListAllAsync();
    Task<IReadOnlyList<T>> ListAsync(ISpecification<T> spec);
    Task<T> AddAsync(T entity);
    Task UpdateAsync(T entity);
    Task DeleteAsync(T entity);
    Task<int> CountAsync(ISpecification<T> spec);
}

