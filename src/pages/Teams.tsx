import { Header } from '@/components/Header';
import { TeamCard } from '@/components/TeamCard';
import { mockPlayers } from '@/lib/mockData';
import { Users } from 'lucide-react';

const Teams = () => {
  const sortedPlayers = [...mockPlayers].sort((a, b) => b.points - a.points);

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-grass/20 rounded-full px-4 py-2 mb-4">
            <Users className="w-4 h-4 text-grass-light" />
            <span className="text-sm font-medium text-grass-light uppercase tracking-wider">
              Elenco Completo
            </span>
          </div>
          <h1 className="font-display text-5xl md:text-6xl text-foreground mb-4">
            TIMES
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Conheça todos os times que disputam o campeonato das dailies.
          </p>
        </div>

        {/* Teams Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sortedPlayers.map((player, index) => (
            <TeamCard key={player.id} player={player} rank={index + 1} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default Teams;
