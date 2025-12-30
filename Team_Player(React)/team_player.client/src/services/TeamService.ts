import type { Team } from '../interfaces/Team';

export class TeamService {
    static async getTeams(): Promise<Team[]> {
        const response = await fetch('/api/teams');
        if (!response.ok) throw new Error('Failed to fetch teams');
        return await response.json();
    }

    static async getTeam(id: number): Promise<Team> {
        const response = await fetch(`/api/teams/${id}`);
        if (!response.ok) throw new Error('Failed to fetch team');
        return await response.json();
    }

    static async createTeam(team: Team): Promise<Team> {
        const response = await fetch('/api/teams', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(team),
        });
        if (!response.ok) throw new Error('Failed to create team');
        return await response.json();
    }

    static async updateTeam(id: number, team: Team): Promise<Team> {
        const response = await fetch(`/api/teams/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(team),
        });
        if (!response.ok) throw new Error('Failed to update team');
        return await response.json();
    }

    static async deleteTeam(id: number): Promise<void> {
        const response = await fetch(`/api/teams/${id}`, { method: 'DELETE' });
        if (!response.ok) throw new Error('Failed to delete team');
    }
}