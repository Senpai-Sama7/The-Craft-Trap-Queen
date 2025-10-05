'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { useAuth } from '@/contexts/auth-context';
import { Loader2 } from 'lucide-react';


export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const bgImage = PlaceHolderImages.find(p => p.id === 'login-bg');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
    } catch (error) {
      setError('Access Denied. Invalid Credentials.');
      setPassword('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen p-4">
      {bgImage && (
        <Image
          src={bgImage.imageUrl}
          alt={bgImage.imageHint}
          fill
          sizes="100vw"
          className="object-cover"
          data-ai-hint={bgImage.imageHint}
        />
      )}
       <div className="absolute inset-0 bg-background/70 backdrop-blur-sm" />
      <Card className="w-full max-w-sm z-10 glassmorphism">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-3xl text-glow">Admin Access</CardTitle>
          <CardDescription>System Authentication Required</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-background/80"
              required
            />
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-background/80"
              required
            />
            <Button type="submit" className="w-full font-headline tracking-widest gold-glow" disabled={loading}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Authenticate'}
            </Button>
            {error && <p className="text-destructive text-sm text-center mt-2">{error}</p>}
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
