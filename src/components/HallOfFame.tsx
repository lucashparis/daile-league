import { mockPastChampions, Player } from '@/lib/mockData';
import { TeamCrest } from './TeamCrest';
import { Trophy, Star, Crown } from 'lucide-react';
import { cn } from '@/lib/utils';

export function HallOfFame() {
  // Calculate titles per player
  const titleCounts = mockPastChampions.reduce((acc, { player }) => {
    acc[player.id] = (acc[player.id] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Find player with most titles
  const topScorer = Object.entries(titleCounts)
    .sort(([, a], [, b]) => b - a)
    .map(([id, count]) => ({ 
      player: mockPastChampions.find(c => c.player.id === id)!.player, 
      count 
    }))[0];

  return (
    <div className="space-y-8">
      {/* Featured Champion */}
      <div className="relative rounded-2xl overflow-hidden bg-card/80 backdrop-blur-sm border border-gold/30 gold-glow">
        <div className="absolute inset-0 bg-gradient-to-br from-gold/10 via-transparent to-gold/5" />
        <div className="relative p-8 text-center">
          <Crown className="w-12 h-12 text-gold mx-auto mb-4 animate-float" />
          <h2 className="font-display text-3xl text-gold mb-2">Maior Campeão</h2>
          <div className="flex justify-center mb-4">
            <TeamCrest 
              emoji={topScorer.player.crestEmoji} 
              teamName={topScorer.player.teamName} 
              size="xl" 
              isChampion 
            />
          </div>
          <h3 className="font-display text-4xl text-foreground">{topScorer.player.teamName}</h3>
          <p className="text-muted-foreground mb-4">{topScorer.player.name}</p>
          <div className="inline-flex items-center gap-2 bg-gold/20 rounded-full px-6 py-2">
            <Trophy className="w-5 h-5 text-gold" />
            <span className="font-display text-2xl text-gold">{topScorer.count} Títulos</span>
          </div>
        </div>
      </div>

      {/* Past Champions List */}
      <div className="rounded-xl overflow-hidden bg-card/80 backdrop-blur-sm border border-border">
        <div className="bg-grass-dark/40 px-6 py-4 border-b border-border flex items-center gap-3">
          <Trophy className="w-6 h-6 text-gold" />
          <h2 className="font-display text-2xl tracking-wider text-foreground">Campeões Anteriores</h2>
        </div>
        
        <div className="divide-y divide-border">
          {mockPastChampions.map(({ season, player }, index) => (
            <div
              key={season}
              className={cn(
                'flex items-center gap-4 p-4 transition-colors hover:bg-secondary/30',
                'animate-slide-up'
              )}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gold/20">
                <Star className="w-4 h-4 text-gold" />
              </div>
              <TeamCrest emoji={player.crestEmoji} teamName={player.teamName} size="md" isChampion />
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-foreground">{player.teamName}</div>
                <div className="text-sm text-muted-foreground">{player.name}</div>
              </div>
              <div className="text-right">
                <div className="font-display text-lg text-gold">{season}</div>
                <div className="text-sm text-muted-foreground">{player.points} pts</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
