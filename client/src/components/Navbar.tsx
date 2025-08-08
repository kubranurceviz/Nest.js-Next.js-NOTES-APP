'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { removeAuthToken, isAuthenticated } from '@/lib/auth';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const router = useRouter();
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    setAuthenticated(isAuthenticated());
  }, []);

  const handleLogout = () => {
    removeAuthToken();
    router.push('/login');
  };

  if (!authenticated) {
    return null;
  }

  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/notes" className="text-xl font-bold">Notes App</Link>
        <div className="space-x-4">
          <Link href="/notes" className="hover:text-blue-200">Notes</Link>
          <Link href="/notes/create" className="hover:text-blue-200">Create Note</Link>
          <button 
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}