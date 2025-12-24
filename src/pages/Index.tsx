import { Header } from '@/components/Header';
import { SeasonBanner } from '@/components/SeasonBanner';
import { LeagueTable } from '@/components/LeagueTable';
import { MatchResult } from '@/components/MatchResult';
import { mockPlayers, mockRecentMatches, getCurrentSeason } from '@/lib/mockData';
import { Calendar } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <SeasonBanner />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* League Table - Main Content */}
          <div className="lg:col-span-2">
            <LeagueTable players={mockPlayers} title={`Classificação - ${getCurrentSeason()}`} />
          </div>
          
          {/* Recent Matches - Sidebar */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-primary" />
              <h2 className="font-display text-xl text-foreground">Últimas Partidas</h2>
            </div>
            
            {mockRecentMatches.slice(0, 3).map((match) => (
              <MatchResult key={match.id} match={match} />
            ))}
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
