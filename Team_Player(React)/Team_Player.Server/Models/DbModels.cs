using Microsoft.EntityFrameworkCore;

namespace Team_Player.Server.Models
{
    public class Player
    {
        public int Id { get; set; }
        public string PlayerName { get; set; }
        public string Position { get; set; }
        public decimal Salary { get; set; }
        public int TeamId { get; set; }
    }

    public class Team
    {
        public int Id { get; set; }

        public string TeamName { get; set; }
        public DateTime FoundedYear { get; set; } = DateTime.Now;
        public bool IsActive { get; set; }
        public decimal TeamBudget { get; set; }
        public string? LogoUrl { get; set; }
        public List<Player> Players { get; set; } = new List<Player>();
    }

    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Player> Players { get; set; }
        public DbSet<Team> Teams { get; set; }


    }
}