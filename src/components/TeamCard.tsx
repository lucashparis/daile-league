import { Player } from '@/lib/gameData';
import { TeamCrest } from './TeamCrest';
import { cn } from '@/lib/utils';
import { Trophy, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface TeamCardProps {
  player: Player;
  rank: number;
}

export function TeamCard({ player, rank }: TeamCardProps) {
  const winRate = player.gamesPlayed > 0 
    ? Math.round((player.wins / player.gamesPlayed) * 100) 
    : 0;

  const getTrendIcon = () => {
    if (player.wins > player.losses) return <TrendingUp className="w-4 h-4 text-primary" />;
    if (player.wins < player.losses) return <TrendingDown className="w-4 h-4 text-destructive" />;
    return <Minus className="w-4 h-4 text-muted-foreground" />;
  };

  return (
    <div 
      className={cn(
        'group relative rounded-xl overflow-hidden bg-card/80 backdrop-blur-sm border border-border',
        'transition-all duration-300 hover:scale-[1.02] hover:shadow-xl',
        rank === 1 && 'border-gold/50 gold-glow'
      )}
    >
      {/* Rank Badge */}
      <div className={cn(
        'absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center font-display text-lg',
        rank === 1 ? 'bg-gold text-background' : 
        rank === 2 ? 'bg-silver text-background' :
        rank === 3 ? 'bg-bronze text-background' :
        'bg-secondary text-muted-foreground'
      )}>
        {rank}
      </div>

      <div className="p-6">
        {/* Team Info */}
        <div className="flex flex-col items-center text-center mb-6">
          <TeamCrest 
            emoji={player.crestEmoji} 
            teamName={player.teamName} 
            size="xl" 
            isChampion={rank === 1}
            className="mb-4 group-hover:animate-float"
          />
          <h3 className="font-display text-2xl text-foreground">{player.teamName}</h3>
          <p className="text-muted-foreground">{player.name}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center">
            <div className="text-2xl font-display text-primary">{player.wins}</div>
            <div className="text-xs text-muted-foreground uppercase">Vitórias</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-display text-muted-foreground">{player.draws}</div>
            <div className="text-xs text-muted-foreground uppercase">Empates</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-display text-destructive">{player.losses}</div>
            <div className="text-xs text-muted-foreground uppercase">Derrotas</div>
          </div>
        </div>

        {/* Footer Stats */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center gap-2">
            <Trophy className={cn(
              'w-4 h-4',
              rank === 1 ? 'text-gold' : 'text-muted-foreground'
            )} />
            <span className={cn(
              'font-display text-xl',
              rank === 1 ? 'text-gold' : 'text-foreground'
            )}>
              {player.points} pts
            </span>
          </div>
          <div className="flex items-center gap-2">
            {getTrendIcon()}
            <span className="text-sm text-muted-foreground">{winRate}% vitórias</span>
          </div>
        </div>
      </div>
    </div>
  );
}
