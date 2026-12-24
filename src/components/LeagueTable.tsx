import { Player } from '@/lib/gameData';
import { TeamCrest } from './TeamCrest';
import { cn } from '@/lib/utils';
import { Trophy, Medal, Award } from 'lucide-react';

interface LeagueTableProps {
  players: Player[];
  title?: string;
}

export function LeagueTable({ players, title = 'Classificação' }: LeagueTableProps) {
  const sortedPlayers = [...players].sort((a, b) => b.points - a.points);

  const getPositionStyle = (position: number) => {
    switch (position) {
      case 1:
        return 'bg-gold/10 border-l-4 border-l-gold';
      case 2:
        return 'bg-silver/5 border-l-4 border-l-silver';
      case 3:
        return 'bg-bronze/5 border-l-4 border-l-bronze';
      default:
        return 'border-l-4 border-l-transparent';
    }
  };

  const getPositionIcon = (position: number) => {
    switch (position) {
      case 1:
        return <Trophy className="w-5 h-5 text-gold" />;
      case 2:
        return <Medal className="w-5 h-5 text-silver" />;
      case 3:
        return <Award className="w-5 h-5 text-bronze" />;
      default:
        return <span className="w-5 h-5 flex items-center justify-center text-muted-foreground font-bold">{position}</span>;
    }
  };

  return (
    <div className="rounded-xl overflow-hidden bg-card/80 backdrop-blur-sm border border-border stadium-glow">
      <div className="bg-grass-dark/40 px-6 py-4 border-b border-border">
        <h2 className="font-display text-2xl tracking-wider text-foreground">{title}</h2>
      </div>
      
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Tabela de classificação">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-secondary/50">
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground w-12">#</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Time</th>
              <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground w-12">J</th>
              <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground w-12">V</th>
              <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground w-12">E</th>
              <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground w-12">D</th>
              <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground w-16">PTS</th>
            </tr>
          </thead>
          <tbody>
            {sortedPlayers.map((player, index) => (
              <tr
                key={player.id}
                className={cn(
                  'border-b border-border/50 transition-colors hover:bg-secondary/30',
                  getPositionStyle(index + 1),
                  'animate-slide-up'
                )}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <td className="px-4 py-3">
                  {getPositionIcon(index + 1)}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <TeamCrest emoji={player.crestEmoji} teamName={player.teamName} size="sm" isChampion={index === 0} />
                    <div>
                      <div className="font-semibold text-foreground">{player.teamName}</div>
                      <div className="text-sm text-muted-foreground">{player.name}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-center text-muted-foreground">{player.gamesPlayed}</td>
                <td className="px-4 py-3 text-center text-primary font-medium">{player.wins}</td>
                <td className="px-4 py-3 text-center text-muted-foreground">{player.draws}</td>
                <td className="px-4 py-3 text-center text-destructive-text">{player.losses}</td>
                <td className="px-4 py-3 text-center">
                  <span className={cn(
                    'font-display text-xl',
                    index === 0 ? 'text-gold' : 'text-foreground'
                  )}>
                    {player.points}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
