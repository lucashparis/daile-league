export interface Player {
  id: string;
  name: string;
  teamName: string;
  crestEmoji: string;
  points: number;
  wins: number;
  draws: number;
  losses: number;
  gamesPlayed: number;
}

export interface Match {
  id: string;
  date: string;
  order: Player[];
}

export interface Season {
  id: string;
  month: string;
  year: number;
  champion?: Player;
  isActive: boolean;
}

export const mockPlayers: Player[] = [
  { id: '1', name: 'Carlos Silva', teamName: 'Coders FC', crestEmoji: '⚡', points: 28, wins: 8, draws: 4, losses: 3, gamesPlayed: 15 },
  { id: '2', name: 'Ana Santos', teamName: 'Debug United', crestEmoji: '🔥', points: 25, wins: 7, draws: 4, losses: 4, gamesPlayed: 15 },
  { id: '3', name: 'Pedro Costa', teamName: 'Git Guardians', crestEmoji: '🛡️', points: 23, wins: 6, draws: 5, losses: 4, gamesPlayed: 15 },
  { id: '4', name: 'Maria Oliveira', teamName: 'Pixel Pioneers', crestEmoji: '🎯', points: 21, wins: 5, draws: 6, losses: 4, gamesPlayed: 15 },
  { id: '5', name: 'Lucas Ferreira', teamName: 'Sprint Stars', crestEmoji: '⭐', points: 19, wins: 5, draws: 4, losses: 6, gamesPlayed: 15 },
  { id: '6', name: 'Julia Lima', teamName: 'Merge Masters', crestEmoji: '🚀', points: 17, wins: 4, draws: 5, losses: 6, gamesPlayed: 15 },
  { id: '7', name: 'Rafael Souza', teamName: 'Deploy Dragons', crestEmoji: '🐉', points: 15, wins: 3, draws: 6, losses: 6, gamesPlayed: 15 },
  { id: '8', name: 'Camila Rocha', teamName: 'API Avengers', crestEmoji: '💜', points: 12, wins: 2, draws: 6, losses: 7, gamesPlayed: 15 },
];

export const mockPastChampions: { season: string; player: Player }[] = [
  { season: 'Novembro 2024', player: { ...mockPlayers[1], points: 32, wins: 10, draws: 2, losses: 3, gamesPlayed: 15 } },
  { season: 'Outubro 2024', player: { ...mockPlayers[0], points: 29, wins: 9, draws: 2, losses: 4, gamesPlayed: 15 } },
  { season: 'Setembro 2024', player: { ...mockPlayers[2], points: 27, wins: 8, draws: 3, losses: 4, gamesPlayed: 15 } },
  { season: 'Agosto 2024', player: { ...mockPlayers[0], points: 30, wins: 9, draws: 3, losses: 3, gamesPlayed: 15 } },
  { season: 'Julho 2024', player: { ...mockPlayers[3], points: 26, wins: 7, draws: 5, losses: 3, gamesPlayed: 15 } },
];

export const mockRecentMatches: Match[] = [
  {
    id: '1',
    date: '2024-12-23',
    order: [mockPlayers[3], mockPlayers[1], mockPlayers[0], mockPlayers[5], mockPlayers[2], mockPlayers[7], mockPlayers[4], mockPlayers[6]],
  },
  {
    id: '2',
    date: '2024-12-20',
    order: [mockPlayers[0], mockPlayers[2], mockPlayers[4], mockPlayers[1], mockPlayers[6], mockPlayers[3], mockPlayers[7], mockPlayers[5]],
  },
  {
    id: '3',
    date: '2024-12-19',
    order: [mockPlayers[5], mockPlayers[0], mockPlayers[1], mockPlayers[2], mockPlayers[3], mockPlayers[4], mockPlayers[6], mockPlayers[7]],
  },
];

export function shufflePlayers(players: Player[]): Player[] {
  const shuffled = [...players];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
}

export function getCurrentSeason(): string {
  const now = new Date();
  const months = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
  return `${months[now.getMonth()]} ${now.getFullYear()}`;
}
