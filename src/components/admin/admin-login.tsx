'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

type AdminLoginProps = {
  onLoginSuccess: () => void;
};

export default function AdminLogin({ onLoginSuccess }: AdminLoginProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const bgImage = PlaceHolderImages.find(p => p.id === 'login-bg');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin') {
      onLoginSuccess();
    } else {
      setError('Access Denied. Invalid Credentials.');
      setPassword('');
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen p-4">
      {bgImage && (
        <Image
          src={bgImage.imageUrl}
          alt={bgImage.imageHint}
          fill
          className="object-cover"
          data-ai-hint={bgImage.imageHint}
        />
      )}
       <div className="absolute inset-0 bg-background/70 backdrop-blur-sm" />
      <Card className="w-full max-w-sm z-10 glassmorphism">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-3xl text-glow-primary">Admin Access</CardTitle>
          <CardDescription>System Authentication Required</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              type="password"
              placeholder="Enter Passkey..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-background/80 text-center font-code"
            />
            <Button type="submit" className="w-full font-headline tracking-widest neon-glow-primary">
              Authenticate
            </Button>
            {error && <p className="text-destructive text-sm text-center mt-2">{error}</p>}
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
