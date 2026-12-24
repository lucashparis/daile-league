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

export interface MatchResult {
  id: string;
  date: string;
  seasonId: string;
  order: {
    playerId: string;
    position: number;
    result: 'win' | 'draw' | 'loss';
    pointsEarned: number;
  }[];
}

interface Season {
  id: string;
  month: string;
  year: number;
  championId?: string;
  isActive: boolean;
  startDate: string;
  endDate?: string;
}

interface GameData {
  players: Player[];
  matches: MatchResult[];
  seasons: Season[];
}

const initialPlayers: Player[] = [
  { 
    id: 'player-1', 
    name: 'Breno Antonuci', 
    teamName: 'Sport Club Marcha Lenta', 
    crestEmoji: '🐢', 
    points: 0, 
    wins: 0, 
    draws: 0, 
    losses: 0, 
    gamesPlayed: 0 
  },
  { 
    id: 'player-2', 
    name: 'Gabriel Zubioli', 
    teamName: 'Atlético Zubirão', 
    crestEmoji: '🦁', 
    points: 0, 
    wins: 0, 
    draws: 0, 
    losses: 0, 
    gamesPlayed: 0 
  },
  { 
    id: 'player-3', 
    name: 'Leonardo Gonçalves', 
    teamName: 'Os Guri', 
    crestEmoji: '🧉', 
    points: 0, 
    wins: 0, 
    draws: 0, 
    losses: 0, 
    gamesPlayed: 0 
  },
  { 
    id: 'player-4', 
    name: 'Lucas Paris', 
    teamName: 'PSG de Cianorte', 
    crestEmoji: '🗼', 
    points: 0, 
    wins: 0, 
    draws: 0, 
    losses: 0, 
    gamesPlayed: 0 
  },
  { 
    id: 'player-5', 
    name: 'Thales Ribeiro', 
    teamName: 'Nordeste FC', 
    crestEmoji: '☀️', 
    points: 0, 
    wins: 0, 
    draws: 0, 
    losses: 0, 
    gamesPlayed: 0 
  },
];

export function getCurrentSeasonInfo(): { month: string; year: number; id: string } {
  const now = new Date();
  const months = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
  return {
    month: months[now.getMonth()],
    year: now.getFullYear(),
    id: `season-${now.getFullYear()}-${now.getMonth() + 1}`
  };
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
}

export function shufflePlayers(players: Player[]): Player[] {
  const shuffled = [...players];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function calculatePoints(position: number, totalPlayers: number): { result: 'win' | 'draw' | 'loss'; points: number } {
  if (position === 0) {
    return { result: 'win', points: 3 };
  } else if (position === 1 || position === 2) {
    return { result: 'draw', points: 1 };
  }
  return { result: 'loss', points: 0 };
}

const STORAGE_KEY = 'daily-league-data';

function loadGameData(): GameData {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Erro ao carregar dados:', error);
  }
  
  const seasonInfo = getCurrentSeasonInfo();
  return {
    players: [...initialPlayers],
    matches: [],
    seasons: [{
      id: seasonInfo.id,
      month: seasonInfo.month,
      year: seasonInfo.year,
      isActive: true,
      startDate: new Date().toISOString()
    }]
  };
}

function saveGameData(data: GameData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Erro ao salvar dados:', error);
  }
}

export function registerMatch(drawnOrder: Player[]): MatchResult {
  const data = loadGameData();
  const seasonInfo = getCurrentSeasonInfo();
  
  const matchResult: MatchResult = {
    id: `match-${Date.now()}`,
    date: new Date().toISOString().split('T')[0],
    seasonId: seasonInfo.id,
    order: drawnOrder.map((player, index) => {
      const { result, points } = calculatePoints(index, drawnOrder.length);
      return {
        playerId: player.id,
        position: index,
        result,
        pointsEarned: points
      };
    })
  };
  
  const updatedPlayers = data.players.map(player => {
    const matchPlayer = matchResult.order.find(o => o.playerId === player.id);
    if (matchPlayer) {
      return {
        ...player,
        points: player.points + matchPlayer.pointsEarned,
        wins: player.wins + (matchPlayer.result === 'win' ? 1 : 0),
        draws: player.draws + (matchPlayer.result === 'draw' ? 1 : 0),
        losses: player.losses + (matchPlayer.result === 'loss' ? 1 : 0),
        gamesPlayed: player.gamesPlayed + 1
      };
    }
    return player;
  });
  
  const seasons = [...data.seasons];
  const currentSeason = seasons.find(s => s.id === seasonInfo.id);
  if (!currentSeason) {
    seasons.push({
      id: seasonInfo.id,
      month: seasonInfo.month,
      year: seasonInfo.year,
      isActive: true,
      startDate: new Date().toISOString()
    });
  }
  
  const updatedData: GameData = {
    players: updatedPlayers,
    matches: [...data.matches, matchResult],
    seasons
  };
  
  saveGameData(updatedData);
  
  return matchResult;
}

export function getRecentMatches(limit: number = 5): MatchResult[] {
  const data = loadGameData();
  return data.matches
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);
}

export function getPlayers(): Player[] {
  const data = loadGameData();
  return data.players.sort((a, b) => b.points - a.points);
}

export function getPlayerById(id: string): Player | undefined {
  const data = loadGameData();
  return data.players.find(p => p.id === id);
}

export function getPastChampions(): { season: string; player: Player }[] {
  const data = loadGameData();
  
  return data.seasons
    .filter(s => !s.isActive && s.championId)
    .map(season => {
      const player = data.players.find(p => p.id === season.championId);
      return {
        season: `${season.month} ${season.year}`,
        player: player!
      };
    })
    .filter(c => c.player);
}
