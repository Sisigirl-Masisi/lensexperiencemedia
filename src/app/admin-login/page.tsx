'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Loader2, Lock } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // If someone signed in with a non-admin account, sign them out and explain.
  useEffect(() => {
    if (params.get('error') === 'not-allowed') {
      createClient().auth.signOut();
      setError('This account does not have admin access.');
    }
  }, [params]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    const { error } = await createClient().auth.signInWithPassword({ email, password });
    if (error) {
      setError('Incorrect email or password.');
      setLoading(false);
      return;
    }
    router.push('/admin-dashboard');
    router.refresh();
  }

  const inputClass =
    'w-full px-4 py-2.5 rounded-lg bg-input border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/30 transition-colors';

  return (
    <main className="min-h-screen flex items-center justify-center bg-background px-6">
      <div className="glass-panel rounded-2xl p-8 w-full max-w-sm">
        <div className="flex items-center gap-2 mb-6">
          <Lock size={18} className="text-gold" />
          <h1 className="text-lg font-700 text-foreground">Admin Login</h1>
        </div>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-600 tracking-wide text-muted-foreground mb-1.5">Email</label>
            <input type="email" required autoComplete="email" value={email}
              onChange={(e) => setEmail(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className="block text-xs font-600 tracking-wide text-muted-foreground mb-1.5">Password</label>
            <input type="password" required autoComplete="current-password" value={password}
              onChange={(e) => setPassword(e.target.value)} className={inputClass} />
          </div>
          {error && <p className="text-xs text-red-400">{error}</p>}
          <button type="submit" disabled={loading}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gold text-primary-foreground text-sm font-600 rounded-lg hover:bg-gold-light disabled:opacity-60 transition-all">
            {loading ? <><Loader2 size={16} className="animate-spin" /> Signing in...</> : 'Sign in'}
          </button>
        </form>
      </div>
    </main>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}