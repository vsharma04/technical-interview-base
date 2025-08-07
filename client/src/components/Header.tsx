'use client';

import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Menu } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated, logout, user } = useAuth();
 

  const toggleMobileMenu = () => setMobileMenuOpen((prev) => !prev);

  return (
    <nav className="sticky top-0 z-50 bg-background-transparent p-4 h-[80px] backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between w-full">
        <div className="flex-1">
          <Link to="/" className="text-xl font-semibold">
            ToDo's
          </Link>
        </div>

        <div className="hidden md:flex flex-1 justify-center gap-8 items-center">
          <Link to="/home" className="text-muted-foreground hover:text-primary">
            Home
          </Link>
          <Link
            to="/about"
            className="text-muted-foreground hover:text-primary"
          >
            About
          </Link>
        </div>

        <div className="flex-1 flex justify-end items-center gap-2">
          {isAuthenticated ? (
            <DropdownMenu>
              <DropdownMenuTrigger>
                <Avatar>
                  <AvatarFallback>
                    {user?.[0]?.toUpperCase() ?? 'U'}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>{user}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout}>Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button asChild variant="outline">
              <Link to="/login">Login</Link>
            </Button>
          )}

          <button className="md:hidden ml-2" onClick={toggleMobileMenu}>
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden mt-2 space-y-2 px-4">
          <Link
            to="/home"
            className="block text-muted-foreground hover:text-primary"
          >
            Home
          </Link>
          <Link
            to="/about"
            className="block text-muted-foreground hover:text-primary"
          >
            About
          </Link>

          {isAuthenticated ? (
            <Button
              variant="outline"
              className="w-full bg-transparent"
              onClick={logout}
            >
              Logout
            </Button>
          ) : (
            <Button variant="outline" className="w-full" asChild>
              <Link to="/login">Login</Link>
            </Button>
          )}
        </div>
      )}
    </nav>
  );
}
