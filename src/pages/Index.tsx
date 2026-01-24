import { Header } from '@/components/Header';
import { SeasonBanner } from '@/components/SeasonBanner';
import { LeagueTable } from '@/components/LeagueTable';
import { MatchResult } from '@/components/MatchResult';
import { getPlayers, getRecentMatches, getCurrentSeasonInfo } from '@/lib/gameData';
import { Calendar } from 'lucide-react';

const Index = () => {
  const players = getPlayers();
  const recentMatches = getRecentMatches(3);
  const seasonInfo = getCurrentSeasonInfo();

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <SeasonBanner />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* League Table - Main Content */}
          <div className="lg:col-span-2">
            <LeagueTable players={players} title={`Classificação - ${seasonInfo.month} ${seasonInfo.year}`} />
          </div>
          
          {/* Recent Matches - Sidebar */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-primary" />
              <h2 className="font-display text-xl text-foreground">Últimas Partidas</h2>
            </div>
            
            {recentMatches.length > 0 ? (
              recentMatches.map((match) => (
                <MatchResult key={match.id} match={match} />
              ))
            ) : (
              <div className="rounded-xl bg-card/80 backdrop-blur-sm border border-border p-6 text-center">
                <p className="text-muted-foreground">Nenhuma partida ainda. Inicie uma Daily!</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-16">
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-muted-foreground text-sm">
            Daily League © {new Date().getFullYear()} — Transformando dailies em campeonatos épicos ⚽
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
