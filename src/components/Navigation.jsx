// src/components/Navigation.jsx
import { Link, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import { Scan, User, Home } from 'lucide-react';

export function Navigation() {
  const location = useLocation();

  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold font-heading">
            <Scan className="w-6 h-6 text-primary" />
            NutriScan
          </Link>

          <div className="flex items-center gap-4">
            <Button
              asChild
              variant={location.pathname === '/' ? "default" : "ghost"}
              size="sm"
            >
              <Link to="/">
                <Home className="w-4 h-4 mr-2" />
                Home
              </Link>
            </Button>
            <Button
              asChild
              variant={location.pathname === '/scanner' ? "default" : "ghost"}
              size="sm"
            >
              <Link to="/scanner">
                <Scan className="w-4 h-4 mr-2" />
                Scanner
              </Link>
            </Button>
            <Button
              asChild
              variant={location.pathname === '/dashboard' ? "default" : "ghost"}
              size="sm"
            >
              <Link to="/dashboard">
                <User className="w-4 h-4 mr-2" />
                Dashboard
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}