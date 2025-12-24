import { Header } from '@/components/Header';
import { HallOfFame } from '@/components/HallOfFame';
import { Crown, Star } from 'lucide-react';

const HallOfFamePage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-12 relative">
          {/* Decorative stars */}
          <div className="absolute top-0 left-1/4 text-gold/20 animate-float">
            <Star className="w-8 h-8" fill="currentColor" />
          </div>
          <div className="absolute top-8 right-1/3 text-gold/30 animate-float" style={{ animationDelay: '1s' }}>
            <Star className="w-6 h-6" fill="currentColor" />
          </div>
          <div className="absolute top-4 right-1/4 text-gold/20 animate-float" style={{ animationDelay: '2s' }}>
            <Star className="w-10 h-10" fill="currentColor" />
          </div>

          <div className="inline-flex items-center gap-2 bg-gold/20 rounded-full px-4 py-2 mb-4">
            <Crown className="w-4 h-4 text-gold" />
            <span className="text-sm font-medium text-gold uppercase tracking-wider">
              Sala de Troféus
            </span>
          </div>
          <h1 className="font-display text-5xl md:text-6xl text-foreground mb-4">
            HALL DA FAMA
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Os maiores campeões da história das dailies. Lendas que deixaram sua marca no campeonato.
          </p>
        </div>

        {/* Hall of Fame Content */}
        <div className="max-w-3xl mx-auto">
          <HallOfFame />
        </div>
      </main>
    </div>
  );
};

export default HallOfFamePage;
