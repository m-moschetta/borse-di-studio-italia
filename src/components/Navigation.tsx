import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { Menu, X, LogOut, Shield, User } from 'lucide-react';
import { NeobrutalistButton } from '@/components/shared/NeobrutalistButton';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin, logout } = useAuth();

  const toggleMenu = () => setIsOpen(!isOpen);

  const links = [
    { href: '/', label: 'Home' },
    { href: '/borse', label: 'Borse' },
    { href: '/guida-isee', label: 'Guida ISEE' },
    { href: '/about', label: 'About' },
  ];

  const isActive = (path: string) => location.pathname === path;
  const isAdminPage = location.pathname.startsWith('/admin');

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Logout effettuato con successo');
      navigate('/');
    } catch (error) {
      toast.error('Errore durante il logout');
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b-4 border-black">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-black uppercase tracking-tighter hover:underline">
          borsedistudio.org
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                "font-bold text-lg hover:underline decoration-4 underline-offset-4",
                isActive(link.href) ? "underline decoration-[#FFED4E]" : ""
              )}
            >
              {link.label}
            </Link>
          ))}
          
          {isAdmin && (
            <Link
              to="/admin/moderazioni"
              className={cn(
                "font-bold text-lg hover:underline decoration-4 underline-offset-4 flex items-center gap-1",
                isAdminPage ? "underline decoration-[#FF006E]" : ""
              )}
            >
              <Shield className="w-4 h-4" />
              Admin
            </Link>
          )}

          {isAuthenticated ? (
            <>
              <Link to="/feedback">
                <NeobrutalistButton variant="primary" className="h-10 px-4 flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Feedback
                </NeobrutalistButton>
              </Link>
              <NeobrutalistButton 
                variant="secondary" 
                className="h-10 px-4 flex items-center gap-2"
                onClick={handleLogout}
              >
                <LogOut className="w-4 h-4" />
                Logout
              </NeobrutalistButton>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/auth/login">
                <NeobrutalistButton variant="secondary" className="h-10 px-4">
                  Login
                </NeobrutalistButton>
              </Link>
              <Link to="/auth/register">
                <NeobrutalistButton variant="primary" className="h-10 px-4">
                  Registrati
                </NeobrutalistButton>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={toggleMenu}>
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 top-[76px] bg-[#F5F5F5] z-40 p-6 flex flex-col gap-6 border-t-4 border-black h-[calc(100vh-76px)]">
          {links.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={() => setIsOpen(false)}
              className={cn(
                "text-2xl font-black uppercase border-b-2 border-black pb-2",
                isActive(link.href) ? "bg-[#FFED4E]" : ""
              )}
            >
              {link.label}
            </Link>
          ))}
          
          {isAdmin && (
            <Link
              to="/admin/moderazioni"
              onClick={() => setIsOpen(false)}
              className={cn(
                "text-2xl font-black uppercase border-b-2 border-black pb-2 flex items-center gap-2",
                isAdminPage ? "bg-[#FF006E] text-white" : ""
              )}
            >
              <Shield className="w-6 h-6" />
              Area Admin
            </Link>
          )}

          {isAuthenticated ? (
            <>
              <Link to="/feedback" onClick={() => setIsOpen(false)}>
                <NeobrutalistButton variant="primary" className="w-full h-14 text-xl mt-4">
                  Invia Feedback
                </NeobrutalistButton>
              </Link>
              <NeobrutalistButton 
                variant="secondary" 
                className="w-full h-14 text-xl mt-4 flex items-center justify-center gap-2"
                onClick={() => {
                  handleLogout();
                  setIsOpen(false);
                }}
              >
                <LogOut className="w-5 h-5" />
                Logout
              </NeobrutalistButton>
            </>
          ) : (
            <>
              <Link to="/auth/login" onClick={() => setIsOpen(false)}>
                <NeobrutalistButton variant="secondary" className="w-full h-14 text-xl mt-4">
                  Login
                </NeobrutalistButton>
              </Link>
              <Link to="/auth/register" onClick={() => setIsOpen(false)}>
                <NeobrutalistButton variant="primary" className="w-full h-14 text-xl mt-2">
                  Registrati
                </NeobrutalistButton>
              </Link>
            </>
          )}
          
          <div className="mt-auto">
            <p className="font-bold text-sm">Guide Rapide:</p>
            <div className="flex flex-col gap-2 mt-2">
              <Link to="/guida-superiori" onClick={() => setIsOpen(false)} className="underline font-medium">Scuole Superiori</Link>
              <Link to="/guida-universita" onClick={() => setIsOpen(false)} className="underline font-medium">Università</Link>
              <Link to="/guida-dottorato" onClick={() => setIsOpen(false)} className="underline font-medium">Dottorato</Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
