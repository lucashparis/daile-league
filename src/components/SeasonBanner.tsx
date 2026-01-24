import { getCurrentSeasonInfo, getPlayers } from '@/lib/gameData';
import { TeamCrest } from './TeamCrest';
import { Calendar, TrendingUp, Trophy } from 'lucide-react';

export function SeasonBanner() {
  const players = getPlayers();
  const leader = players[0]; // Already sorted by points
  const seasonInfo = getCurrentSeasonInfo();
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
              {seasonInfo.month} {seasonInfo.year}
            </h2>
            <p className="text-muted-foreground">
              {daysRemaining} dias restantes
            </p>
          </div>

          {/* Leader Card */}
          {leader && leader.points > 0 ? (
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
          ) : (
            <div className="flex items-center gap-4 bg-secondary/30 rounded-xl p-4 border border-border">
              <span className="text-muted-foreground">Nenhuma partida ainda</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
