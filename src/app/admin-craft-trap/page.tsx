'use client';

import AdminLogin from '@/components/admin/admin-login';
import AdminDashboard from '@/components/admin/admin-dashboard';
import ScanLines from '@/components/ui/scan-lines';
import { useAuth } from '@/contexts/auth-context';

export default function AdminPage() {
  const { user, logout } = useAuth();

  return (
    <div className="relative min-h-screen">
      <ScanLines />
      {user ? (
        <AdminDashboard onLogout={logout} />
      ) : (
        <AdminLogin />
      )}
    </div>
  );
}
