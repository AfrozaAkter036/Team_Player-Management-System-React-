namespace Team_Player.Server.Models.Dtos
{
    public class TeamDto
    {
        public int Id { get; set; }
        public string TeamName { get; set; }
        public DateTime FoundedYear { get; set; }
        public bool IsActive { get; set; }
        public string? LogoUrl { get; set; }
        public decimal TeamBudget { get; set; }
        public IFormFile? logo { get; set; }

        public string PlayersJson { get; set; }
    }

    public class PlayerDTO
    {
        public string PlayerName { get; set; }
        public string Position { get; set; }
        public decimal Salary { get; set; }
    }
}