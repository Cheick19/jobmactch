import { Button } from './ui/button';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from './ui/dropdown-menu';
import { 
  LayoutDashboard, 
  Briefcase, 
  FileText, 
  CreditCard, 
  LogOut, 
  Crown 
} from 'lucide-react';

interface NavigationProps {
  user: {
    id: string;
    email: string;
    name: string;
    isPremium: boolean;
  };
  currentScreen: string;
  onNavigate: (screen: 'dashboard' | 'jobs' | 'pricing') => void;
  onLogout: () => void;
}

export function Navigation({ user, currentScreen, onNavigate, onLogout }: NavigationProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-xl font-bold text-primary">CVAnalyzer</h1>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Button
                variant={currentScreen === 'dashboard' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => onNavigate('dashboard')}
                className="flex items-center gap-2"
              >
                <LayoutDashboard className="h-4 w-4" />
                Tableau de bord
              </Button>
              <Button
                variant={currentScreen === 'jobs' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => onNavigate('jobs')}
                className="flex items-center gap-2"
              >
                <Briefcase className="h-4 w-4" />
                Offres d'emploi
              </Button>
              <Button
                variant={currentScreen === 'pricing' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => onNavigate('pricing')}
                className="flex items-center gap-2"
              >
                <CreditCard className="h-4 w-4" />
                Abonnement
              </Button>
            </div>
          </div>

          {/* User Menu */}
          <div className="flex items-center gap-4">
            {user.isPremium && (
              <div className="flex items-center gap-1 px-2 py-1 bg-accent/10 rounded-full">
                <Crown className="h-3 w-3 text-accent" />
                <span className="text-xs font-medium text-accent">Premium</span>
              </div>
            )}
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="relative h-8 w-8 rounded-full bg-transparent hover:bg-secondary transition-colors">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="" alt={user.name} />
                    <AvatarFallback>{user.name.charAt(0).toUpperCase()}</AvatarFallback>
                  </Avatar>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end">
                <div className="flex items-center justify-start gap-2 p-2">
                  <div className="flex flex-col space-y-1 leading-none">
                    <p className="font-medium">{user.name}</p>
                    <p className="w-[200px] truncate text-sm text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => onNavigate('dashboard')}>
                  <LayoutDashboard className="mr-2 h-4 w-4" />
                  Tableau de bord
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onNavigate('jobs')}>
                  <Briefcase className="mr-2 h-4 w-4" />
                  Offres d'emploi
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onNavigate('pricing')}>
                  <CreditCard className="mr-2 h-4 w-4" />
                  Abonnement
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={onLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Se déconnecter
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </nav>
  );
}