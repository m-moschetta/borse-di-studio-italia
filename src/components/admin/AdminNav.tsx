import React from 'react';
import { Link, useLocation } from 'react-router';
import { cn } from '@/lib/utils';

const adminLinks = [
  { href: '/admin/moderazioni', label: 'Moderazioni' },
  { href: '/admin/carica-csv', label: 'Import CSV' },
  { href: '/admin/segnalazioni', label: 'Segnalazioni' },
  { href: '/admin/utenti', label: 'Utenti' },
];

export function AdminNav() {
  const location = useLocation();

  return (
    <div className="mb-8 flex flex-wrap gap-3">
      {adminLinks.map((link) => (
        <Link
          key={link.href}
          to={link.href}
          className={cn(
            'px-4 py-2 border-2 border-black font-bold bg-white',
            location.pathname === link.href ? 'bg-[#FFED4E]' : 'hover:bg-gray-100'
          )}
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
}
