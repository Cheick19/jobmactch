import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { AuthPage } from './components/AuthPage';
import { Dashboard } from './components/Dashboard';
import { JobListings } from './components/JobListings';
import { CoverLetterGenerator } from './components/CoverLetterGenerator';
import { PricingPage } from './components/PricingPage';
import { Navigation } from './components/Navigation';

type Screen = 'landing' | 'auth' | 'dashboard' | 'jobs' | 'cover-letter' | 'pricing';

interface User {
  id: string;
  email: string;
  name: string;
  isAuthenticated: boolean;
  isPremium: boolean;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing');
  const [user, setUser] = useState<User | null>(null);
  const [selectedJob, setSelectedJob] = useState<any>(null);

  const handleLogin = (userData: Omit<User, 'isAuthenticated'>) => {
    setUser({ ...userData, isAuthenticated: true });
    setCurrentScreen('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentScreen('landing');
  };

  const navigateToScreen = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const handleGenerateCoverLetter = (job: any) => {
    setSelectedJob(job);
    setCurrentScreen('cover-letter');
  };

  if (!user && (currentScreen === 'dashboard' || currentScreen === 'jobs' || currentScreen === 'cover-letter')) {
    setCurrentScreen('auth');
  }

  return (
    <div className="min-h-screen bg-background">
      {user && (
        <Navigation 
          user={user}
          currentScreen={currentScreen}
          onNavigate={navigateToScreen}
          onLogout={handleLogout}
        />
      )}
      
      <main className={user ? "pt-16" : ""}>
        {currentScreen === 'landing' && (
          <LandingPage 
            onNavigate={navigateToScreen}
          />
        )}
        
        {currentScreen === 'auth' && (
          <AuthPage 
            onLogin={handleLogin}
            onNavigate={navigateToScreen}
          />
        )}
        
        {currentScreen === 'dashboard' && user && (
          <Dashboard 
            user={user}
            onNavigate={navigateToScreen}
          />
        )}
        
        {currentScreen === 'jobs' && user && (
          <JobListings 
            user={user}
            onGenerateCoverLetter={handleGenerateCoverLetter}
          />
        )}
        
        {currentScreen === 'cover-letter' && user && selectedJob && (
          <CoverLetterGenerator 
            user={user}
            job={selectedJob}
            onNavigate={navigateToScreen}
          />
        )}
        
        {currentScreen === 'pricing' && (
          <PricingPage 
            user={user}
            onNavigate={navigateToScreen}
          />
        )}
      </main>
    </div>
  );
}