'use client';

import { useEffect, useState } from 'react';

export type Overview = {
  photosPublished: number;
  photosHidden: number;
  categoriesActive: number;
  categoriesWithPhotos: number;
  bookingsTotal: number;
  bookingsUnread: number;
  bookingsThisMonth: number;
  monthly: { month: string; full: string; bookings: number }[];
  byCategory: { name: string; value: number }[];
};

// One shared request, so the cards and both charts don't each hit the server.
let cache: { at: number; promise: Promise<Overview> } | null = null;

function load(): Promise<Overview> {
  if (cache && Date.now() - cache.at < 5000) return cache.promise;
  const promise = fetch('/api/admin/overview', { cache: 'no-store' }).then(async (res) => {
    if (res.status === 401 || res.status === 403) {
      window.location.href = '/admin-login';
      throw new Error('Not signed in');
    }
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.ok) throw new Error(json.error || 'Could not load the overview.');
    return json as Overview;
  });
  cache = { at: Date.now(), promise };
  promise.catch(() => {
    if (cache?.promise === promise) cache = null;
  });
  return promise;
}

export function useOverview() {
  const [data, setData] = useState<Overview | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    let cancelled = false;
    load()
      .then((d) => !cancelled && setData(d))
      .catch((e) => !cancelled && setError(e instanceof Error ? e.message : 'Could not load the overview.'));
    return () => {
      cancelled = true;
    };
  }, []);
  return { data, error, loading: !data && !error };
}