using ECommerceApp.Domain.Entities;
using ECommerceApp.Domain.Enums;
using ECommerceApp.Shared.Interfaces;

namespace ECommerceApp.Application.Interfaces
{
    public interface ICommandeRepository : IGenericInterface<Commande>
    {
        Task<IReadOnlyList<Commande>> GetByUtilisateurAsync(int utilisateurId, StatutCommande statut);
    }
}
