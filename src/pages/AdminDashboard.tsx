import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db, collection, addDoc, serverTimestamp } from '../lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Category } from '../types';
import { LogOut, Plus, FileText, LayoutDashboard, Settings, Image as ImageIcon, Send } from 'lucide-react';

const categories: Category[] = ['Trending', 'News', 'Entertainment', 'Sports', 'Technology', 'Business', 'Lifestyle'];

export const AdminDashboard: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  // Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Category>('News');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [tags, setTags] = useState('');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser && currentUser.email === "fmidradio@gmail.com") {
        setUser(currentUser);
      } else {
        navigate('/admin');
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      
      await addDoc(collection(db, 'posts'), {
        title,
        slug,
        category,
        excerpt,
        content,
        image: imageUrl || `https://picsum.photos/seed/${slug}/800/450`,
        videoUrl: videoUrl || '',
        tags: tags.split(',').map(t => t.trim()),
        author: user.displayName || 'Admin',
        date: new Date().toISOString().split('T')[0],
        createdAt: serverTimestamp()
      });

      alert("Artikel berhasil dipublikasikan!");
      // Reset form
      setTitle('');
      setExcerpt('');
      setContent('');
      setImageUrl('');
      setVideoUrl('');
      setTags('');
    } catch (err: any) {
      alert("Gagal mempublikasikan: " + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white hidden md:flex flex-col">
        <div className="p-6 border-b border-gray-800">
          <h2 className="text-xl font-black tracking-tighter uppercase">Warta<span className="text-red-600">Admin</span></h2>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-red-600 rounded-lg font-bold text-sm">
            <Plus className="h-4 w-4" /> Tulis Artikel
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded-lg font-bold text-sm text-gray-400">
            <FileText className="h-4 w-4" /> Semua Berita
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded-lg font-bold text-sm text-gray-400">
            <LayoutDashboard className="h-4 w-4" /> Statistik
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded-lg font-bold text-sm text-gray-400">
            <Settings className="h-4 w-4" /> Pengaturan
          </button>
        </nav>
        <div className="p-4 border-t border-gray-800">
          <button 
            onClick={() => auth.signOut()}
            className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white font-bold text-sm"
          >
            <LogOut className="h-4 w-4" /> Keluar
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <div className="max-w-4xl mx-auto">
          <header className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-black tracking-tighter uppercase">Buat Artikel <span className="text-red-600">Baru</span></h1>
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Halo, {user?.displayName}</span>
              <img src={user?.photoURL} className="h-10 w-10 rounded-full border-2 border-white shadow-sm" alt="Avatar" />
            </div>
          </header>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Card className="border-none shadow-sm">
              <CardContent className="p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400">Judul Berita</label>
                  <input 
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Masukkan judul yang menarik..."
                    className="w-full text-2xl font-bold border-none focus:ring-0 outline-none placeholder:text-gray-200"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-gray-400">Kategori</label>
                    <select 
                      value={category}
                      onChange={(e) => setCategory(e.target.value as Category)}
                      className="w-full bg-gray-50 border-none rounded-lg px-4 py-3 font-bold text-sm outline-none focus:ring-1 focus:ring-red-600"
                    >
                      {categories.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-gray-400">Tags (Pisahkan dengan koma)</label>
                    <input 
                      value={tags}
                      onChange={(e) => setTags(e.target.value)}
                      placeholder="AI, Teknologi, Masa Depan"
                      className="w-full bg-gray-50 border-none rounded-lg px-4 py-3 font-bold text-sm outline-none focus:ring-1 focus:ring-red-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-gray-400">URL Gambar Utama</label>
                    <div className="relative">
                      <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-300" />
                      <input 
                        value={imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                        placeholder="https://example.com/image.jpg"
                        className="w-full bg-gray-50 border-none rounded-lg pl-12 pr-4 py-3 font-bold text-sm outline-none focus:ring-1 focus:ring-red-600"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-gray-400">URL Video (YouTube/Vimeo)</label>
                    <div className="relative">
                      <Send className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-300" />
                      <input 
                        value={videoUrl}
                        onChange={(e) => setVideoUrl(e.target.value)}
                        placeholder="https://www.youtube.com/embed/..."
                        className="w-full bg-gray-50 border-none rounded-lg pl-12 pr-4 py-3 font-bold text-sm outline-none focus:ring-1 focus:ring-red-600"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400">Ringkasan (Excerpt)</label>
                  <textarea 
                    required
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    rows={2}
                    placeholder="Tulis ringkasan singkat berita..."
                    className="w-full bg-gray-50 border-none rounded-lg px-4 py-3 font-bold text-sm outline-none focus:ring-1 focus:ring-red-600 resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400">Konten Artikel (HTML)</label>
                  <textarea 
                    required
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={10}
                    placeholder="<p>Tulis isi berita di sini...</p>"
                    className="w-full bg-gray-50 border-none rounded-lg px-4 py-3 font-mono text-sm outline-none focus:ring-1 focus:ring-red-600"
                  />
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end gap-4">
              <Button variant="ghost" className="font-bold uppercase tracking-widest text-xs">Simpan Draft</Button>
              <Button 
                type="submit" 
                disabled={submitting}
                className="bg-red-600 hover:bg-red-700 text-white font-black px-8 py-6 rounded-xl uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-red-200"
              >
                {submitting ? "Memproses..." : <><Send className="h-4 w-4" /> Publikasikan Sekarang</>}
              </Button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};
