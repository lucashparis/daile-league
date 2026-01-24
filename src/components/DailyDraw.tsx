import { useState, useCallback } from 'react';
import { Player, shufflePlayers, getPlayers, registerMatch } from '@/lib/gameData';
import { TeamCrest } from './TeamCrest';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';
import { Play, RotateCcw, Trophy, Handshake, X, Sparkles, Save } from 'lucide-react';
import { toast } from 'sonner';

export function DailyDraw() {
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawComplete, setDrawComplete] = useState(false);
  const [drawnOrder, setDrawnOrder] = useState<Player[]>([]);
  const [currentRevealIndex, setCurrentRevealIndex] = useState(-1);
  const [isSaved, setIsSaved] = useState(false);

  const startDraw = useCallback(async () => {
    setIsDrawing(true);
    setDrawComplete(false);
    setCurrentRevealIndex(-1);
    setIsSaved(false);
    
    const players = getPlayers();
    const shuffled = shufflePlayers(players);
    setDrawnOrder(shuffled);

    // Reveal each player one by one with dramatic timing
    for (let i = 0; i < shuffled.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setCurrentRevealIndex(i);
    }

    await new Promise(resolve => setTimeout(resolve, 500));
    setIsDrawing(false);
    setDrawComplete(true);
  }, []);

  const saveMatch = useCallback(() => {
    if (drawnOrder.length > 0 && !isSaved) {
      registerMatch(drawnOrder);
      setIsSaved(true);
      toast.success('Resultado salvo com sucesso!', {
        description: 'A pontuação foi atualizada na tabela.'
      });
    }
  }, [drawnOrder, isSaved]);

  const resetDraw = useCallback(() => {
    setDrawnOrder([]);
    setDrawComplete(false);
    setCurrentRevealIndex(-1);
    setIsSaved(false);
  }, []);

  const getResultIcon = (position: number) => {
    if (position === 0) return <Trophy className="w-5 h-5 text-gold" />;
    if (position <= 2) return <Handshake className="w-5 h-5 text-silver" />;
    return <X className="w-5 h-5 text-destructive/60" />;
  };

  const getResultLabel = (position: number) => {
    if (position === 0) return { text: 'VITÓRIA', points: '+3 pts', color: 'text-gold' };
    if (position <= 2) return { text: 'EMPATE', points: '+1 pt', color: 'text-silver' };
    return { text: 'DERROTA', points: '0 pts', color: 'text-destructive/60' };
  };

  const getCardStyle = (position: number) => {
    if (position === 0) return 'bg-gradient-to-r from-gold/20 via-gold/10 to-transparent border-gold gold-glow';
    if (position <= 2) return 'bg-gradient-to-r from-silver/10 via-silver/5 to-transparent border-silver/50';
    return 'bg-card/50 border-border';
  };

  return (
    <div className="space-y-6">
      {/* Draw Controls */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
        {!drawComplete && (
          <Button
            onClick={startDraw}
            disabled={isDrawing}
            size="lg"
            className={cn(
              'font-display text-xl tracking-wider px-12 py-6',
              'bg-grass hover:bg-grass-light transition-all duration-300',
              'stadium-glow hover:scale-105',
              isDrawing && 'animate-pulse'
            )}
          >
            {isDrawing ? (
              <>
                <Sparkles className="w-6 h-6 mr-2 animate-spin" />
                SORTEANDO...
              </>
            ) : (
              <>
                <Play className="w-6 h-6 mr-2" />
                INICIAR DAILY
              </>
            )}
          </Button>
        )}
        
        {drawComplete && (
          <div className="flex gap-3">
            {!isSaved && (
              <Button
                onClick={saveMatch}
                size="lg"
                className="font-display text-lg tracking-wider bg-gold hover:bg-gold/80 text-background"
              >
                <Save className="w-5 h-5 mr-2" />
                SALVAR RESULTADO
              </Button>
            )}
            <Button
              onClick={resetDraw}
              variant="outline"
              size="lg"
              className="font-display text-lg tracking-wider"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              NOVO SORTEIO
            </Button>
          </div>
        )}
      </div>

      {/* Saved confirmation */}
      {isSaved && (
        <div className="text-center py-2">
          <span className="inline-flex items-center gap-2 bg-grass/20 text-grass-light px-4 py-2 rounded-full text-sm font-medium">
            ✓ Resultado salvo na temporada
          </span>
        </div>
      )}

      {/* Draw Animation Area */}
      {isDrawing && currentRevealIndex < 0 && (
        <div className="flex justify-center py-16">
          <div className="relative">
            <div className="w-32 h-32 rounded-full bg-grass/20 animate-ping absolute" />
            <div className="w-32 h-32 rounded-full bg-grass/40 flex items-center justify-center animate-pulse-glow">
              <span className="text-6xl animate-spin-slow">⚽</span>
            </div>
          </div>
        </div>
      )}

      {/* Draw Results */}
      {drawnOrder.length > 0 && (
        <div className="space-y-3 max-w-2xl mx-auto">
          {drawnOrder.map((player, index) => {
            const isRevealed = index <= currentRevealIndex;
            const result = getResultLabel(index);
            
            return (
              <div
                key={player.id}
                className={cn(
                  'rounded-xl border-2 overflow-hidden transition-all duration-500',
                  isRevealed ? getCardStyle(index) : 'bg-secondary/30 border-border opacity-30',
                  isRevealed && index === currentRevealIndex && 'animate-bounce-in'
                )}
              >
                <div className={cn(
                  'flex items-center gap-4 p-4',
                  !isRevealed && 'blur-sm'
                )}>
                  <div className={cn(
                    'font-display text-3xl w-12 text-center',
                    index === 0 && isRevealed ? 'text-gold' : 'text-muted-foreground'
                  )}>
                    {index + 1}º
                  </div>
                  
                  <TeamCrest 
                    emoji={player.crestEmoji} 
                    teamName={player.teamName} 
                    size="lg" 
                    isChampion={index === 0 && isRevealed}
                  />
                  
                  <div className="flex-1 min-w-0">
                    <div className="font-display text-2xl text-foreground">{player.teamName}</div>
                    <div className="text-muted-foreground">{player.name}</div>
                  </div>
                  
                  {isRevealed && (
                    <div className="flex flex-col items-end gap-1">
                      <div className="flex items-center gap-2">
                        {getResultIcon(index)}
                        <span className={cn('font-bold uppercase', result.color)}>{result.text}</span>
                      </div>
                      <span className={cn('font-display text-lg', result.color)}>{result.points}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Empty State */}
      {!isDrawing && drawnOrder.length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-grass/10 flex items-center justify-center">
            <span className="text-5xl">⚽</span>
          </div>
          <h3 className="font-display text-2xl text-foreground mb-2">Pronto para a Daily?</h3>
          <p className="text-muted-foreground max-w-md mx-auto">
            Clique em "Iniciar Daily" para sortear a ordem de fala de hoje. 
            Quem falar primeiro ganha a vitória!
          </p>
        </div>
      )}
    </div>
  );
}
