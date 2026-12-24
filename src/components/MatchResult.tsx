import { MatchResult as MatchResultType, formatDate, getPlayerById } from '@/lib/gameData';
import { TeamCrest } from './TeamCrest';
import { cn } from '@/lib/utils';
import { Trophy, Handshake, X } from 'lucide-react';

interface MatchResultProps {
  match: MatchResultType;
}

export function MatchResult({ match }: MatchResultProps) {
  const getResultIcon = (result: 'win' | 'draw' | 'loss') => {
    if (result === 'win') return <Trophy className="w-4 h-4 text-gold" />;
    if (result === 'draw') return <Handshake className="w-4 h-4 text-silver" />;
    return <X className="w-4 h-4 text-destructive-text" />;
  };

  const getResultLabel = (result: 'win' | 'draw' | 'loss') => {
    if (result === 'win') return 'Vitória';
    if (result === 'draw') return 'Empate';
    return 'Derrota';
  };

  const getResultStyle = (result: 'win' | 'draw' | 'loss') => {
    if (result === 'win') return 'border-l-gold bg-gold/5';
    if (result === 'draw') return 'border-l-silver bg-silver/5';
    return 'border-l-destructive/50';
  };

  return (
    <div className="rounded-xl overflow-hidden bg-card/80 backdrop-blur-sm border border-border">
      <div className="bg-secondary/50 px-4 py-3 border-b border-border">
        <span className="text-sm font-medium text-foreground capitalize">{formatDate(match.date)}</span>
      </div>
      
      <div className="p-4 space-y-2">
        {match.order.map((orderItem, index) => {
          const player = getPlayerById(orderItem.playerId);
          if (!player) return null;
          
          return (
            <div
              key={orderItem.playerId}
              className={cn(
                'flex items-center gap-3 p-2 rounded-lg border-l-4 transition-all hover:bg-secondary/30',
                getResultStyle(orderItem.result)
              )}
            >
              <span className="font-display text-lg w-6 text-center text-muted-foreground">{index + 1}º</span>
              <TeamCrest emoji={player.crestEmoji} teamName={player.teamName} size="sm" />
              <div className="flex-1 min-w-0">
                <div className="font-medium text-foreground truncate">{player.teamName}</div>
                <div className="text-xs text-muted-foreground">{player.name}</div>
              </div>
              <div className="flex items-center gap-1 text-sm">
                {getResultIcon(orderItem.result)}
                <span className="text-muted-foreground hidden sm:inline">{getResultLabel(orderItem.result)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
