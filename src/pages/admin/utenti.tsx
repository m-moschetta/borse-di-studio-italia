import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { AdminNav } from '@/components/admin/AdminNav';
import { NeobrutalistCard } from '@/components/shared/NeobrutalistCard';
import { NeobrutalistButton } from '@/components/shared/NeobrutalistButton';
import { ShieldPlus, Users } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { AppUser, getUsers, setUserRole } from '@/services/users';
import { toast } from 'sonner';

export default function AdminUtentiPage() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<AppUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState('');

  const loadUsers = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (error) {
      console.error('Error loading users:', error);
      toast.error('Errore nel caricamento utenti');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const filteredUsers = useMemo(() => {
    const search = query.trim().toLowerCase();
    if (!search) return users;
    return users.filter((u) =>
      `${u.email} ${u.displayName ?? ''}`.toLowerCase().includes(search)
    );
  }, [users, query]);

  const promoteToAdmin = async (userId: string) => {
    try {
      await setUserRole(userId, 'admin');
      toast.success('Utente promosso ad admin');
      await loadUsers();
    } catch (error) {
      console.error('Error promoting user:', error);
      toast.error('Errore durante la promozione');
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F0F0]">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <Users className="w-8 h-8 md:w-10 md:h-10 border-2 border-black rounded-full p-1 bg-white" />
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">
            Gestione Utenti
          </h1>
          <span className="bg-black text-white px-3 py-1 font-bold text-sm transform -rotate-2">
            ADMIN
          </span>
        </div>

        <AdminNav />

        <NeobrutalistCard className="mb-6 bg-white">
          <label className="block font-bold uppercase text-sm mb-2">
            Cerca utente (email o nome)
          </label>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full h-12 border-2 border-black px-3 font-medium"
            placeholder="es. mario@..."
          />
        </NeobrutalistCard>

        {isLoading ? (
          <div className="grid gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-32 bg-gray-200 animate-pulse border-4 border-gray-300" />
            ))}
          </div>
        ) : filteredUsers.length === 0 ? (
          <NeobrutalistCard className="bg-white text-center py-14">
            <h2 className="text-2xl font-black">Nessun utente trovato</h2>
          </NeobrutalistCard>
        ) : (
          <div className="grid gap-4">
            {filteredUsers.map((u) => {
              const isCurrentUser = currentUser?.uid === u.id;
              const isAlreadyAdmin = u.role === 'admin';
              return (
                <NeobrutalistCard key={u.id} className="bg-white">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <p className="text-lg font-black">{u.displayName || 'Utente senza nome'}</p>
                      <p className="font-bold text-gray-700">{u.email}</p>
                      <div className="mt-2">
                        <span className="px-2 py-1 border-2 border-black bg-[#FFED4E] font-bold text-xs uppercase">
                          ruolo: {u.role}
                        </span>
                        {isCurrentUser && (
                          <span className="ml-2 px-2 py-1 border-2 border-black bg-white font-bold text-xs uppercase">
                            tu
                          </span>
                        )}
                      </div>
                    </div>
                    <div>
                      <NeobrutalistButton
                        onClick={() => promoteToAdmin(u.id)}
                        disabled={isAlreadyAdmin}
                        className="bg-[#4ADE80] hover:bg-[#4ADE80] text-black disabled:bg-gray-300"
                      >
                        <ShieldPlus className="w-4 h-4 mr-2" />
                        {isAlreadyAdmin ? 'Già admin' : 'Nomina admin'}
                      </NeobrutalistButton>
                    </div>
                  </div>
                </NeobrutalistCard>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
