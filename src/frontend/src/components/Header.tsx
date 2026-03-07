import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { Gamepad2, Menu, X } from "lucide-react";
import { useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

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
    navigate({ to: "/" });
  };

  const navItems = [
    { label: "Play", path: "/" },
    { label: "Leaderboard", path: "/leaderboard" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <button
            type="button"
            onClick={() => navigate({ to: "/" })}
            className="flex items-center gap-2 font-bold text-xl text-primary hover:opacity-80 transition-opacity"
          >
            <Gamepad2 className="h-6 w-6" />
            <span className="hidden sm:inline">Parkour Blocks</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                type="button"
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
                {isLoggingIn ? "Connecting..." : "Login"}
              </Button>
            )}

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-foreground"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border/40">
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  type="button"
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
                  {isLoggingIn ? "Connecting..." : "Login"}
                </Button>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
