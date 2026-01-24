import { LeagueTable } from '@/components/LeagueTable';
import { MatchResult } from '@/components/MatchResult';
import { HallOfFame } from '@/components/HallOfFame';
import { getPlayers, getRecentMatches, getCurrentSeasonInfo } from '@/lib/gameData';
import { ExternalLink, Trophy, Calendar, Crown, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';

const PublicPage = () => {
  const players = getPlayers();
  const recentMatches = getRecentMatches(5);
  const seasonInfo = getCurrentSeasonInfo();

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success('Link copiado para a área de transferência!');
    } catch {
      toast.error('Erro ao copiar o link');
    }
  };

  return (
    <div className="min-h-screen">
      {/* Public Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-grass flex items-center justify-center shadow-lg">
                <span className="text-xl">⚽</span>
              </div>
              <div>
                <h1 className="font-display text-xl leading-none text-foreground">DAILY LEAGUE</h1>
                <p className="text-xs text-muted-foreground">{seasonInfo.month} {seasonInfo.year}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button onClick={handleShare} variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Compartilhar
              </Button>
              <Link to="/">
                <Button variant="outline" size="sm">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Área Admin
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-12">
        {/* Season Banner */}
        <section className="text-center py-12 relative">
          <div className="absolute inset-0 grass-texture opacity-20 rounded-2xl" />
          <div className="relative">
            <h2 className="font-display text-4xl md:text-6xl text-foreground mb-4">
              {seasonInfo.month} {seasonInfo.year}
            </h2>
            <p className="text-xl text-muted-foreground">
              Acompanhe a classificação do campeonato das dailies em tempo real
            </p>
          </div>
        </section>

        {/* League Table Section */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <Trophy className="w-6 h-6 text-gold" />
            <h2 className="font-display text-3xl text-foreground">Classificação</h2>
          </div>
          <LeagueTable players={players} />
        </section>

        {/* Recent Matches Section */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <Calendar className="w-6 h-6 text-primary" />
            <h2 className="font-display text-3xl text-foreground">Últimas Partidas</h2>
          </div>
          {recentMatches.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentMatches.map((match) => (
                <MatchResult key={match.id} match={match} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl bg-card/80 backdrop-blur-sm border border-border p-8 text-center">
              <p className="text-muted-foreground">Nenhuma partida ainda. O campeonato está prestes a começar!</p>
            </div>
          )}
        </section>

        {/* Hall of Fame Section */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <Crown className="w-6 h-6 text-gold" />
            <h2 className="font-display text-3xl text-foreground">Hall da Fama</h2>
          </div>
          <HallOfFame />
        </section>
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

export default PublicPage;
