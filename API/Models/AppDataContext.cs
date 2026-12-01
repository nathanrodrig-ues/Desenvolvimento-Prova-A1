using Microsoft.EntityFrameworkCore;
using API.Models;

namespace API.Models;

public class AppDataContext : DbContext
{
    public DbSet<Chamado> Chamados { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder){
        optionsBuilder.UseSqlite("Data Source=NATHAN_RODRIGUES.db");
    }
}
