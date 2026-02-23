import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Button } from '@/components/ui/button';
import { Leaf, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const navigate = useNavigate();
  const { identity, login, clear, isLoggingIn } = useInternetIdentity();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isAuthenticated = !!identity && !identity.getPrincipal().isAnonymous();

  const handleLogin = () => {
    login();
  };

  const handleLogout = () => {
    clear();
    navigate({ to: '/' });
  };

  const navItems = [
    { label: 'Home', path: '/', public: true },
    { label: 'Disposal Centers', path: '/centers', public: true },
    { label: 'Submit Item', path: '/submit', public: false },
    { label: 'Dashboard', path: '/dashboard', public: false },
    { label: 'My Impact', path: '/impact', public: false },
  ];

  const visibleNavItems = navItems.filter(item => item.public || isAuthenticated);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <button
            onClick={() => navigate({ to: '/' })}
            className="flex items-center gap-2 font-bold text-xl text-primary hover:opacity-80 transition-opacity"
          >
            <Leaf className="h-6 w-6" />
            <span className="hidden sm:inline">EcoWaste</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {visibleNavItems.map((item) => (
              <button
                key={item.path}
                onClick={() => navigate({ to: item.path })}
                className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <Button
                onClick={handleLogout}
                variant="outline"
                size="sm"
                className="hidden md:inline-flex"
              >
                Logout
              </Button>
            ) : (
              <Button
                onClick={handleLogin}
                disabled={isLoggingIn}
                size="sm"
                className="hidden md:inline-flex"
              >
                {isLoggingIn ? 'Connecting...' : 'Login'}
              </Button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-foreground"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border/40">
            <nav className="flex flex-col gap-4">
              {visibleNavItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => {
                    navigate({ to: item.path });
                    setMobileMenuOpen(false);
                  }}
                  className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors text-left"
                >
                  {item.label}
                </button>
              ))}
              {isAuthenticated ? (
                <Button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  variant="outline"
                  size="sm"
                  className="w-full"
                >
                  Logout
                </Button>
              ) : (
                <Button
                  onClick={() => {
                    handleLogin();
                    setMobileMenuOpen(false);
                  }}
                  disabled={isLoggingIn}
                  size="sm"
                  className="w-full"
                >
                  {isLoggingIn ? 'Connecting...' : 'Login'}
                </Button>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
