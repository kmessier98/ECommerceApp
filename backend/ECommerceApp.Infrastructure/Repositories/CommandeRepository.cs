using ECommerceApp.Application.Interfaces;
using ECommerceApp.Domain.Entities;
using ECommerceApp.Domain.Enums;
using ECommerceApp.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;
using System.Linq.Expressions;

namespace ECommerceApp.Infrastructure.Repositories
{
    public class CommandeRepository : ICommandeRepository
    {
        private readonly AppDbContext _dbContext;

        public CommandeRepository(AppDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        public async Task CreateAsync(Commande entity)
        {
            await _dbContext.Commandes.AddAsync(entity);
            await _dbContext.SaveChangesAsync();
        }

        public Task DeleteAsync(Commande entity)
        {
            throw new NotImplementedException();
        }

        public Task<Commande?> FindByIdAsync(int id)
        {
            throw new NotImplementedException();
        }

        public Task<IReadOnlyList<Commande>> GetAllAsync()
        {
            throw new NotImplementedException();
        }

        public async Task<IReadOnlyList<Commande>> GetByUtilisateurAsync(int utilisateurId, StatutCommande statut)
        {
            return await _dbContext.Commandes
                .Include(c => c.Articles)
                    .ThenInclude(a => a.Produit)
                .Where(c => c.UtilisateurId == utilisateurId && c.Statut == statut)
                .OrderByDescending(c => c.Id)   // les plus récentes d'abord
                .AsNoTracking()                 // lecture seule, EF n'a pas besoin de suivre les entités
                .ToListAsync();
        }

        public async Task<Commande?> GetByAsync(Expression<Func<Commande, bool>> predicate)
        {
            return await _dbContext.Commandes
               .Include(a => a.Articles)
                .ThenInclude(p => p.Produit)
               .SingleOrDefaultAsync(predicate);
        }

        public async Task UpdateAsync(Commande entity)
        {
            _dbContext.Commandes.Update(entity);
            await _dbContext.SaveChangesAsync();
        }
    }
}
