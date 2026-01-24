import { Header } from '@/components/Header';
import { DailyDraw } from '@/components/DailyDraw';
import { getCurrentSeasonInfo } from '@/lib/gameData';
import { Sparkles } from 'lucide-react';

const Daily = () => {
  const today = new Date().toLocaleDateString('pt-BR', { 
    weekday: 'long', 
    day: 'numeric', 
    month: 'long',
    year: 'numeric'
  });
  const seasonInfo = getCurrentSeasonInfo();

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-grass/20 rounded-full px-4 py-2 mb-4">
            <Sparkles className="w-4 h-4 text-grass-light" />
            <span className="text-sm font-medium text-grass-light uppercase tracking-wider">
              {seasonInfo.month} {seasonInfo.year}
            </span>
          </div>
          <h1 className="font-display text-5xl md:text-6xl text-foreground mb-4">
            SORTEIO DA DAILY
          </h1>
          <p className="text-xl text-muted-foreground capitalize">{today}</p>
        </div>

        {/* Draw Component */}
        <DailyDraw />
      </main>
    </div>
  );
};

export default Daily;
