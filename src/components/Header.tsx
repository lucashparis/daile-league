import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Trophy, Calendar, Crown, Users, ExternalLink } from 'lucide-react';
import { getCurrentSeasonInfo } from '@/lib/gameData';

const navItems = [
  { path: '/', label: 'Campeonato', icon: Trophy },
  { path: '/daily', label: 'Daily', icon: Calendar },
  { path: '/hall-of-fame', label: 'Hall da Fama', icon: Crown },
  { path: '/teams', label: 'Times', icon: Users },
];

export function Header() {
  const location = useLocation();
  const seasonInfo = getCurrentSeasonInfo();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-grass flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <span aria-hidden="true" className="text-xl">⚽</span>
            </div>
            <div className="sr-only sm:not-sr-only">
              <p className="font-display text-xl leading-none tracking-tight text-foreground">DAILY LEAGUE</p>
              <p className="text-xs text-muted-foreground">{seasonInfo.month} {seasonInfo.year}</p>
            </div>
          </Link>

          <nav className="flex items-center gap-1">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all',
                  'hover:bg-secondary',
                  location.pathname === path
                    ? 'bg-grass/20 text-grass-light'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <Icon className="w-4 h-4" />
                <span className="sr-only md:not-sr-only">{label}</span>
              </Link>
            ))}
          </nav>

          <Link
            to="/public"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary hover:bg-secondary/80 text-foreground text-sm font-medium transition-all"
          >
            <ExternalLink className="w-4 h-4" />
            <span className="sr-only sm:not-sr-only">Página Pública</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
