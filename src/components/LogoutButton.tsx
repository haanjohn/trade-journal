'use client';
import { useRouter } from 'next/navigation';

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/trade-journal/api/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  };

  return (
    <button
      onClick={handleLogout}
      className="px-4 py-2 border border-gray-700 rounded font-mono text-sm text-gray-400 hover:text-neonRed hover:border-neonRed transition-all"
    >
      [ LOGOUT ]
    </button>
  );
}
