import { getCurrentSeason, mockPlayers } from '@/lib/mockData';
import { TeamCrest } from './TeamCrest';
import { Calendar, TrendingUp, Trophy } from 'lucide-react';

export function SeasonBanner() {
  const leader = [...mockPlayers].sort((a, b) => b.points - a.points)[0];
  const daysRemaining = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate() - new Date().getDate();

  return (
    <div className="relative rounded-2xl overflow-hidden bg-card/80 backdrop-blur-sm border border-border mb-8">
      {/* Grass texture background */}
      <div className="absolute inset-0 grass-texture opacity-30" />
      
      {/* Floodlight effect */}
      <div className="absolute inset-0 floodlight-effect" />
      
      <div className="relative p-6 md:p-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Season Info */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-primary mb-2">
              <Calendar className="w-5 h-5" />
              <span className="text-sm font-medium uppercase tracking-wider">Temporada Atual</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-2">
              {getCurrentSeason()}
            </h2>
            <p className="text-muted-foreground">
              {daysRemaining} dias restantes
            </p>
          </div>

          {/* Leader Card */}
          <div className="flex items-center gap-4 bg-gold/10 rounded-xl p-4 border border-gold/30">
            <div className="flex items-center gap-1 text-gold">
              <TrendingUp className="w-5 h-5" />
              <span className="text-sm font-medium uppercase">Líder</span>
            </div>
            <TeamCrest emoji={leader.crestEmoji} teamName={leader.teamName} size="md" isChampion />
            <div>
              <div className="font-display text-xl text-foreground">{leader.teamName}</div>
              <div className="flex items-center gap-2 text-gold">
                <Trophy className="w-4 h-4" />
                <span className="font-display text-lg">{leader.points} pts</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
