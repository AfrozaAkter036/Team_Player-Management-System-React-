using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Team_Player.Server.Models;
using static System.Runtime.InteropServices.JavaScript.JSType;

namespace Team_Player.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TeamsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public TeamsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Teams
        [HttpGet]
        public async Task<ActionResult<List<Team>>> Get()
        {
            return await _context.Teams
                .Include(p => p.Players)
                .ToListAsync();
        }

        // GET: api/Teams/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Team>> GetTeam(int id)
        {
            var team = await _context.Teams
                .Include(p => p.Players)
                .FirstOrDefaultAsync(p => p.Id == id);

            if (team == null)
            {
                return NotFound($"No student found with ID : {id}");
            }

            return team;
        }


        // PUT: api/Teams/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, Team team)
        {
            var existing = await _context.Teams
               .Include(p => p.Players)
               .FirstOrDefaultAsync(p => p.Id == id);
            if (existing == null)
                return NotFound($"Student not found with ID {id}");

            existing.TeamName = team.TeamName;
            existing.FoundedYear = team.FoundedYear;
            existing.IsActive = team.IsActive;
            existing.TeamBudget = team.TeamBudget;
            existing.LogoUrl = team.LogoUrl;
            var incomingIds = team.Players.Select(p => p.Id).ToList();
            var playersToRemove = existing.Players
                     .Where(p => !incomingIds.Contains(p.Id))
                     .ToList();
            _context.Players.RemoveRange(playersToRemove);
            foreach (var newplayer in team.Players)
            {
                if (newplayer.Id > 0)
                {
                    var old = existing.Players.FirstOrDefault(r => r.Id == newplayer.Id);

                    if (old != null)
                    {
                        old.PlayerName = newplayer.PlayerName;
                        old.Position = newplayer.Position;
                        old.Salary = newplayer.Salary;

                    }
                }
                else
                {
                    newplayer.TeamId = existing.Id;
                    existing.Players.Add(newplayer);
                }
            }
                await _context.SaveChangesAsync();

                return Ok(existing);
            
        }


            // POST: api/Teams
            // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
            [HttpPost]
            public async Task<Team> PostTeam(Team team)
            {
                if (team == null)
                {
                    throw new Exception("Bad Request");
                }
                try
                {
                    foreach (var player in team.Players)
                    {
                        player.TeamId = team.Id;
                    }

                    _context.Teams.Add(team);
                    await _context.SaveChangesAsync();
                    return team;
                }
                catch (Exception ex)
                {
                    throw ex;
                }
            }

            // DELETE: api/Teams/5
            [HttpDelete("{id}")]
            public async Task<IActionResult> DeleteTeam(int id)
            {
                var team = await _context.Teams
                     .Include(p => p.Players)
                    .FirstOrDefaultAsync(p => p.Id == id);
                if (team == null)
                {
                    return NotFound();
                }
                _context.Players.RemoveRange(team.Players);
                _context.Teams.Remove(team);
                await _context.SaveChangesAsync();

                return Ok($"Successfully Deleted ID: {id}");
            }


    }
}

