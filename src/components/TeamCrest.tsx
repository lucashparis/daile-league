import { cn } from '@/lib/utils';

interface TeamCrestProps {
  emoji: string;
  teamName: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  isChampion?: boolean;
}

const sizeClasses = {
  sm: 'w-10 h-10 text-lg',
  md: 'w-14 h-14 text-2xl',
  lg: 'w-20 h-20 text-4xl',
  xl: 'w-28 h-28 text-5xl',
};

export function TeamCrest({ emoji, teamName, size = 'md', className, isChampion }: TeamCrestProps) {
  return (
    <div
      className={cn(
        'relative flex items-center justify-center rounded-full bg-secondary border-2 border-border',
        'transition-all duration-300 hover:scale-105',
        sizeClasses[size],
        isChampion && 'border-gold gold-glow',
        className
      )}
      title={teamName}
    >
      <span className="drop-shadow-lg">{emoji}</span>
      {isChampion && (
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-gold rounded-full flex items-center justify-center text-xs">
          👑
        </div>
      )}
    </div>
  );
}
