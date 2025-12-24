import { Match, formatDate } from '@/lib/mockData';
import { TeamCrest } from './TeamCrest';
import { cn } from '@/lib/utils';
import { Trophy, Handshake, X } from 'lucide-react';

interface MatchResultProps {
  match: Match;
}

export function MatchResult({ match }: MatchResultProps) {
  const getResultIcon = (position: number) => {
    if (position === 0) return <Trophy className="w-4 h-4 text-gold" />;
    if (position <= 2) return <Handshake className="w-4 h-4 text-silver" />;
    return <X className="w-4 h-4 text-destructive/60" />;
  };

  const getResultLabel = (position: number) => {
    if (position === 0) return 'Vitória';
    if (position <= 2) return 'Empate';
    return 'Derrota';
  };

  const getResultStyle = (position: number) => {
    if (position === 0) return 'border-l-gold bg-gold/5';
    if (position <= 2) return 'border-l-silver bg-silver/5';
    return 'border-l-destructive/50';
  };

  return (
    <div className="rounded-xl overflow-hidden bg-card/80 backdrop-blur-sm border border-border">
      <div className="bg-secondary/50 px-4 py-3 border-b border-border">
        <span className="text-sm font-medium text-foreground capitalize">{formatDate(match.date)}</span>
      </div>
      
      <div className="p-4 space-y-2">
        {match.order.map((player, index) => (
          <div
            key={player.id}
            className={cn(
              'flex items-center gap-3 p-2 rounded-lg border-l-4 transition-all hover:bg-secondary/30',
              getResultStyle(index)
            )}
          >
            <span className="font-display text-lg w-6 text-center text-muted-foreground">{index + 1}º</span>
            <TeamCrest emoji={player.crestEmoji} teamName={player.teamName} size="sm" />
            <div className="flex-1 min-w-0">
              <div className="font-medium text-foreground truncate">{player.teamName}</div>
              <div className="text-xs text-muted-foreground">{player.name}</div>
            </div>
            <div className="flex items-center gap-1 text-sm">
              {getResultIcon(index)}
              <span className="text-muted-foreground hidden sm:inline">{getResultLabel(index)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
