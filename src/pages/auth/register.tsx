import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router';
import { Navigation } from '@/components/Navigation';
import { NeobrutalistCard } from '@/components/shared/NeobrutalistCard';
import { NeobrutalistButton } from '@/components/shared/NeobrutalistButton';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { UserPlus, Loader2, AlertCircle } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

export default function UserRegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { register, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password.length < 6) {
      setError('La password deve contenere almeno 6 caratteri');
      return;
    }

    if (password !== confirmPassword) {
      setError('Le password non coincidono');
      return;
    }

    setIsLoading(true);
    try {
      await register(email, password, name);
      navigate('/', { replace: true });
    } catch (err: any) {
      if (err.code === 'auth/email-already-in-use') {
        setError('Questa email è già registrata');
      } else {
        setError('Errore durante la registrazione');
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
            <UserPlus className="w-10 h-10 border-2 border-black rounded-full p-1 bg-white" />
            <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tighter">
              Registrazione
            </h1>
          </div>

          <NeobrutalistCard className="bg-white">
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-red-100 border-l-4 border-red-500 p-4 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <p className="text-red-700 font-bold text-sm">{error}</p>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="name" className="font-bold uppercase">Nome (opzionale)</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="border-2 border-black rounded-none h-12 text-lg focus:border-[#FFED4E] focus-visible:ring-0"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="font-bold uppercase">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="border-2 border-black rounded-none h-12 text-lg focus:border-[#FFED4E] focus-visible:ring-0"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="font-bold uppercase">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="border-2 border-black rounded-none h-12 text-lg focus:border-[#FFED4E] focus-visible:ring-0"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirm-password" className="font-bold uppercase">Conferma Password</Label>
                <Input
                  id="confirm-password"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="border-2 border-black rounded-none h-12 text-lg focus:border-[#FFED4E] focus-visible:ring-0"
                />
              </div>

              <NeobrutalistButton
                type="submit"
                className="w-full py-6 text-lg flex items-center justify-center gap-2"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Registrazione in corso...
                  </>
                ) : (
                  'Crea account'
                )}
              </NeobrutalistButton>
            </form>
          </NeobrutalistCard>
        </div>
      </main>
    </div>
  );
}
