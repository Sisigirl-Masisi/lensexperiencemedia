import React from 'react';
import { createClient } from '@supabase/supabase-js';
import PublicNav from '@/components/PublicNav';
import PublicFooter from '@/components/PublicFooter';
import PortfolioGallery from './components/PortfolioGallery';

// Re-fetch from the database at most once a minute, so new uploads appear quickly.
export const revalidate = 60;

async function getGallery() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return { images: [], categories: [] };

  // Public (anon) key: row-level security only lets this read active categories
  // and published photos.
  const db = createClient(url, key, { auth: { persistSession: false } });

  const [cats, photos] = await Promise.all([
    db.from('portfolio_categories').select('id, label').eq('active', true).order('sort_order'),
    db
      .from('portfolio_photos')
      .select('id, title, alt_text, image_url, aspect, category_id')
      .eq('published', true)
      .order('created_at', { ascending: false })
      .limit(500),
  ]);

  if (cats.error || photos.error) {
    console.error('public gallery load failed:', cats.error?.message ?? photos.error?.message);
    return { images: [], categories: [] };
  }

  const labelById = new Map((cats.data ?? []).map((c) => [c.id, c.label]));
  const images = (photos.data ?? [])
    .filter((p) => labelById.has(p.category_id))
    .map((p) => ({
      id: p.id,
      src: p.image_url,
      alt: p.alt_text ?? p.title,
      category: labelById.get(p.category_id) as string,
      title: p.title,
      aspectRatio: p.aspect,
    }));

  // Only show filter buttons for categories that actually have photos.
  const used = new Set(images.map((i) => i.category));
  const categories = (cats.data ?? [])
    .filter((c) => used.has(c.label))
    .map((c) => ({ id: c.id, label: c.label, value: c.label }));

  return { images, categories };
}

export default async function PortfolioPage() {
  const { images, categories } = await getGallery();
  return (
    <main className="min-h-screen bg-background">
      <PublicNav />
      <PortfolioGallery images={images} categories={categories} />
      <PublicFooter />
    </main>
  );
}
