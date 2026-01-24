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
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-grass flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <span className="text-xl">⚽</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="font-display text-xl leading-none text-foreground">DAILY LEAGUE</h1>
              <p className="text-xs text-muted-foreground">{seasonInfo.month} {seasonInfo.year}</p>
            </div>
          </Link>

          {/* Navigation */}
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
                <span className="hidden md:inline">{label}</span>
              </Link>
            ))}
          </nav>

          {/* Public Link */}
          <Link
            to="/public"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary hover:bg-secondary/80 text-foreground text-sm font-medium transition-all"
          >
            <ExternalLink className="w-4 h-4" />
            <span className="hidden sm:inline">Página Pública</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
