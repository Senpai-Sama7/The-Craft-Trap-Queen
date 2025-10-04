'use client';

import { useState, useEffect } from 'react';
import AdminLogin from '@/components/admin/admin-login';
import AdminDashboard from '@/components/admin/admin-dashboard';
import ScanLines from '@/components/ui/scan-lines';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Session-based authentication check
    const sessionAuth = sessionStorage.getItem('craft-trap-queen-auth') === 'true';
    setIsAuthenticated(sessionAuth);
    setIsLoading(false);
  }, []);

  const handleLoginSuccess = () => {
    sessionStorage.setItem('craft-trap-queen-auth', 'true');
    setIsAuthenticated(true);
  };
  
  const handleLogout = () => {
    sessionStorage.removeItem('craft-trap-queen-auth');
    setIsAuthenticated(false);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="font-headline text-primary text-glow-primary">Initializing Security Systems...</p>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen">
      <ScanLines />
      {isAuthenticated ? (
        <AdminDashboard onLogout={handleLogout} />
      ) : (
        <AdminLogin onLoginSuccess={handleLoginSuccess} />
      )}
    </div>
  );
}
