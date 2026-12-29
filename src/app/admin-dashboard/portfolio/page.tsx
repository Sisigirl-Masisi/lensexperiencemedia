'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, Loader2, Pencil, Trash2, UploadCloud } from 'lucide-react';
import { toast } from 'sonner';
import AdminSidebar from '../components/AdminSidebar';
import AdminTopbar from '../components/AdminTopbar';
import { createClient } from '@/lib/supabase/client';

type Category = { id: string; slug: string; label: string };
type Photo = {
  id: string;
  title: string;
  alt_text: string | null;
  image_url: string;
  aspect: string;
  published: boolean;
  category_id: string;
};

const MAX_EDGE = 2400; // resize big camera files in the browser before uploading

async function prepareImage(file: File): Promise<{ blob: Blob; aspect: 'tall' | 'wide' | 'square' }> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const w = Math.round(bitmap.width * scale);
  const h = Math.round(bitmap.height * scale);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, w, h);
  const blob: Blob = await new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Could not process image'))), 'image/jpeg', 0.85)
  );
  const ratio = w / h;
  return { blob, aspect: ratio > 1.2 ? 'wide' : ratio < 0.85 ? 'tall' : 'square' };
}

function titleFromFilename(name: string) {
  return (
    name
      .replace(/\.[^.]+$/, '')
      .replace(/[_-]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 120) || 'Untitled'
  );
}

export default function PortfolioAdminPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [filter, setFilter] = useState('all');
  const [progress, setProgress] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const cancelEdit = useRef(false);

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/portfolio', { cache: 'no-store' });
      if (res.status === 401 || res.status === 403) {
        window.location.href = '/admin-login';
        return;
      }
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || 'Could not load photos.');
      setCategories(json.categories);
      setPhotos(json.photos);
      setCategoryId((prev) => prev || json.categories[0]?.id || '');
    } catch (e) {
      setLoadError(e instanceof Error ? e.message : 'Could not load photos.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function onFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    e.target.value = '';
    if (!files.length) return;
    const cat = categories.find((c) => c.id === categoryId);
    if (!cat) {
      toast.error('Choose a category first.');
      return;
    }

    const supabase = createClient();
    let done = 0;
    let failed = 0;
    for (const file of files) {
      setProgress(`Uploading ${done + failed + 1} of ${files.length}...`);
      try {
        if (!/^image\/(jpeg|png|webp)$/.test(file.type)) {
          throw new Error(`${file.name}: only JPG, PNG or WebP images are supported.`);
        }
        const { blob, aspect } = await prepareImage(file);

        const urlRes = await fetch('/api/admin/portfolio/upload-url', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contentType: 'image/jpeg' }),
        });
        const urlJson = await urlRes.json();
        if (!urlRes.ok || !urlJson.ok) throw new Error(urlJson.error || 'Could not start the upload.');

        const up = await supabase.storage
          .from('portfolio')
          .uploadToSignedUrl(urlJson.path, urlJson.token, blob, { contentType: 'image/jpeg' });
        if (up.error) throw new Error('Upload failed.');

        const title = titleFromFilename(file.name);
        const saveRes = await fetch('/api/admin/portfolio', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            categoryId,
            title,
            altText: `${cat.label} photography - ${title}`.slice(0, 300),
            aspect,
            path: urlJson.path,
          }),
        });
        const saveJson = await saveRes.json();
        if (!saveRes.ok || !saveJson.ok) throw new Error(saveJson.error || 'Could not save the photo.');
        done++;
      } catch (err) {
        failed++;
        toast.error(err instanceof Error ? err.message : 'Upload failed.');
      }
    }
    setProgress(null);
    if (done) toast.success(`${done} photo${done === 1 ? '' : 's'} uploaded`);
    await load();
  }

  async function togglePublished(p: Photo) {
    const res = await fetch(`/api/admin/portfolio/${p.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ published: !p.published }),
    });
    if (!res.ok) return toast.error('Could not update.');
    setPhotos((prev) => prev.map((x) => (x.id === p.id ? { ...x, published: !p.published } : x)));
  }

  function startEdit(p: Photo) {
    cancelEdit.current = false;
    setEditValue(p.title);
    setEditingId(p.id);
  }

  async function saveTitle(p: Photo) {
    const title = editValue.trim();
    setEditingId(null);
    if (cancelEdit.current || !title || title === p.title) return;
    const res = await fetch(`/api/admin/portfolio/${p.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    });
    if (!res.ok) return toast.error('Could not rename the photo.');
    setPhotos((prev) => prev.map((x) => (x.id === p.id ? { ...x, title } : x)));
    toast.success('Photo renamed');
  }

  async function remove(p: Photo) {
    if (!window.confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    const res = await fetch(`/api/admin/portfolio/${p.id}`, { method: 'DELETE' });
    if (!res.ok) return toast.error('Could not delete.');
    setPhotos((prev) => prev.filter((x) => x.id !== p.id));
    toast.success('Photo deleted');
  }

  const labelFor = (id: string) => categories.find((c) => c.id === id)?.label ?? '';
  const shown = photos.filter((p) => filter === 'all' || p.category_id === filter);
  const selectClass =
    'px-4 py-2.5 rounded-lg bg-input border border-border text-sm text-foreground focus:outline-none focus:border-gold/60';

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <AdminSidebar />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <AdminTopbar />
        <main className="flex-1 overflow-y-auto px-6 xl:px-8 py-8">
          <div className="max-w-screen-2xl mx-auto space-y-8">
            <div>
              <h1 className="text-2xl font-700 text-foreground">Portfolio</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Upload photos, hide them from the public site, or delete them.
              </p>
            </div>

            {/* Upload */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-sm font-700 text-foreground mb-4">Upload photos</h3>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className={selectClass}>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.label}</option>
                  ))}
                </select>
                <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" multiple hidden onChange={onFiles} />
                <button
                  type="button"
                  disabled={!!progress || !categories.length}
                  onClick={() => fileRef.current?.click()}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-gold text-primary-foreground text-sm font-600 rounded-lg hover:bg-gold-light disabled:opacity-60 transition-colors"
                >
                  {progress ? <Loader2 size={16} className="animate-spin" /> : <UploadCloud size={16} />}
                  {progress ?? 'Choose photos'}
                </button>
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                JPG, PNG or WebP. Large photos are resized automatically before upload. The photo title comes from the file name.
              </p>
            </div>

            {/* Gallery */}
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center justify-between gap-4 mb-5">
                <h3 className="text-sm font-700 text-foreground">All photos ({shown.length})</h3>
                <select value={filter} onChange={(e) => setFilter(e.target.value)} className={selectClass}>
                  <option value="all">All categories</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.label}</option>
                  ))}
                </select>
              </div>

              {loading && <Loader2 size={20} className="animate-spin text-gold" />}
              {!loading && loadError && <p className="text-sm text-red-400">{loadError}</p>}
              {!loading && !loadError && shown.length === 0 && (
                <p className="text-sm text-muted-foreground">No photos yet. Upload your first ones above.</p>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                {shown.map((p) => (
                  <div key={p.id} className="rounded-lg border border-border overflow-hidden bg-muted/20">
                    <div className="aspect-square bg-muted">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.image_url}
                        alt={p.alt_text ?? p.title}
                        loading="lazy"
                        className={`w-full h-full object-cover ${p.published ? '' : 'opacity-40'}`}
                      />
                    </div>
                    <div className="p-2.5">
                      {editingId === p.id ? (
                        <input
                          autoFocus
                          value={editValue}
                          maxLength={120}
                          onChange={(e) => setEditValue(e.target.value)}
                          onBlur={() => saveTitle(p)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') (e.target as HTMLInputElement).blur();
                            if (e.key === 'Escape') {
                              cancelEdit.current = true;
                              (e.target as HTMLInputElement).blur();
                            }
                          }}
                          className="w-full px-1.5 py-0.5 rounded bg-input border border-gold/50 text-xs text-foreground focus:outline-none"
                        />
                      ) : (
                        <p
                          className="text-xs font-600 text-foreground truncate cursor-text"
                          title="Click to rename"
                          onClick={() => startEdit(p)}
                        >
                          {p.title}
                        </p>
                      )}
                      <p className="text-xs text-muted-foreground truncate">{labelFor(p.category_id)}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => togglePublished(p)}
                          title={p.published ? 'Hide from public site' : 'Show on public site'}
                          className="w-7 h-7 rounded border border-border flex items-center justify-center text-muted-foreground hover:text-gold hover:border-gold/40 transition-colors"
                        >
                          {p.published ? <Eye size={13} /> : <EyeOff size={13} />}
                        </button>
                        <button
                          onClick={() => startEdit(p)}
                          title="Rename photo"
                          className="w-7 h-7 rounded border border-border flex items-center justify-center text-muted-foreground hover:text-gold hover:border-gold/40 transition-colors"
                        >
                          <Pencil size={13} />
                        </button>
                        <button
                          onClick={() => remove(p)}
                          title="Delete photo - this cannot be undone"
                          className="w-7 h-7 rounded border border-border flex items-center justify-center text-muted-foreground hover:text-red-400 hover:border-red-500/30 transition-colors"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}