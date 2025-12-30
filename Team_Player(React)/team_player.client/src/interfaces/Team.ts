import type { Player } from './Player';

export interface Team {
    id: number;
    teamName: string;
    foundedYear: Date;
    isActive: boolean;
    teamBudget: number;
    logoUrl?: string;
    players: Player[];
}