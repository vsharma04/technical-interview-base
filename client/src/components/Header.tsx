'use client';

import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { AnimatePresence, motion } from 'framer-motion';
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
import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated, logout, user } = useAuth();
    const location = useLocation();
    const pathname = location.pathname;

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);
  const toggleMobileMenu = () => setMobileMenuOpen((prev) => !prev);

  return (
    <nav className={`sticky top-0 z-10 bg-background-transparent p-4 h-[80px] backdrop-blur-md ${mobileMenuOpen && 'bg-black'}`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between w-full">
        <div className="flex-1">
          <Link to="/" className={`text-xl font-semibold `}>
            ToDo's
          </Link>
        </div>

        <div className="hidden md:flex flex-1 justify-center gap-8 items-center">
          <Link
            to="/home"
            className={`text-muted-foreground hover:text-primary ${
              pathname === '/home' && 'text-white'
            }`}
          >
            Home
          </Link>
          <Link
            to="/about"
            className={`text-muted-foreground hover:text-primary ${
              pathname === '/about' && 'text-white'
            }`}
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

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden mt-2 space-y-4 px-6 py-6 bg-black h-screen w-full shadow-xl z-60 rounded-b-xl"
          >
            <nav className="flex flex-col gap-4 text-lg">
              <Link
                to="/home"
                className={`transition-colors text-muted-foreground hover:text-primary font-medium ${pathname === '/home' && 'text-white'}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/about"
                className={`transition-colors text-muted-foreground hover:text-primary font-medium ${pathname === '/about' && 'text-white'}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                About
              </Link>

              {isAuthenticated ? (
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                >
                  Logout
                </Button>
              ) : (
                <Button variant="outline" className="w-full" asChild>
                  <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                    Login
                  </Link>
                </Button>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
