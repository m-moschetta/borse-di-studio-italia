import React, { useState } from 'react';
import { useLocation, Navigate, Link } from 'react-router';
import { useAuth } from '@/contexts/AuthContext';
import { Navigation } from '@/components/Navigation';
import { NeobrutalistCard } from '@/components/shared/NeobrutalistCard';
import { NeobrutalistButton } from '@/components/shared/NeobrutalistButton';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Shield, Loader2, AlertCircle } from 'lucide-react';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const { login, logout, isAuthenticated, isAdmin, loading } = useAuth();
  const location = useLocation();

  // Se già autenticato, redirect alla pagina richiesta o moderazioni
  if (!loading && isAuthenticated && isAdmin) {
    const from = (location.state as any)?.from?.pathname || '/admin/moderazioni';
    return <Navigate to={from} replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      await login(email, password);
    } catch (err: any) {
      console.error('Login error:', err);
      if (err.code === 'auth/invalid-credential') {
        setError('Email o password non corretti');
      } else if (err.code === 'auth/too-many-requests') {
        setError('Troppi tentativi. Riprova più tardi.');
      } else {
        setError('Errore durante il login. Riprova.');
  }

  if (!loading && isAuthenticated && !isAdmin) {
    return (
      <div className="min-h-screen bg-[#F0F0F0]">
        <Navigation />
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-md mx-auto">
            <NeobrutalistCard className="bg-white">
              <p className="font-bold text-red-700 mb-6">
                Questo account non ha permessi admin.
              </p>
              <NeobrutalistButton
                onClick={() => logout()}
                className="w-full"
              >
                Logout
              </NeobrutalistButton>
            </NeobrutalistCard>
          </div>
        </main>
      </div>
    );
  }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F0F0]">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-8 justify-center">
            <Shield className="w-10 h-10 border-2 border-black rounded-full p-1 bg-white" />
            <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tighter">
              Area Admin
            </h1>
          </div>

          <NeobrutalistCard className="bg-white">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="text-center mb-6">
                <h2 className="text-xl font-black uppercase mb-2">Accesso Riservato</h2>
                <p className="text-gray-600 font-medium">
                  Inserisci le credenziali per accedere all'area di moderazione
                </p>
              </div>

              {error && (
                <div className="bg-red-100 border-l-4 border-red-500 p-4 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <p className="text-red-700 font-bold text-sm">{error}</p>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="email" className="font-bold uppercase">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="border-2 border-black rounded-none h-12 text-lg focus:border-[#FFED4E] focus-visible:ring-0"
                  placeholder="admin@example.com"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="font-bold uppercase">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="border-2 border-black rounded-none h-12 text-lg focus:border-[#FFED4E] focus-visible:ring-0"
                  placeholder="••••••••"
                />
              </div>

              <NeobrutalistButton
                type="submit"
                variant="primary"
                className="w-full py-6 text-lg flex items-center justify-center gap-2"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Accesso in corso...
                  </>
                ) : (
                  <>
                    <Shield className="w-5 h-5" />
                    Accedi
                  </>
                )}
              </NeobrutalistButton>

              <div className="text-center pt-4 border-t-2 border-dashed border-gray-300">
                <a 
                  href="/" 
                  className="text-sm font-bold text-gray-500 hover:text-black transition-colors"
                >
                  ← Torna alla home
                </a>
                <div className="mt-2 text-sm font-medium">
                  <Link to="/auth/login" className="underline">
                    Login utente normale
                  </Link>
                </div>
              </div>
            </form>
          </NeobrutalistCard>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500 font-medium">
              Se non hai le credenziali admin, puoi comunque{' '}
              <a href="/segnala" className="underline decoration-[#FFED4E] decoration-2 underline-offset-2 hover:text-black">
                segnalare una borsa
              </a>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
