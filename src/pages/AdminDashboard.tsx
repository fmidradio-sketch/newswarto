import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db, collection, addDoc, serverTimestamp, getDocs, query, orderBy, deleteDoc, doc } from '../lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Category } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { LogOut, Plus, FileText, LayoutDashboard, Settings, Image as ImageIcon, Send, Trash2, ExternalLink, Users, MessageSquare, Globe, Bell, Shield, ChevronRight } from 'lucide-react';

const categories: Category[] = ['Trending', 'News', 'Entertainment', 'Sports', 'Technology', 'Business', 'Lifestyle'];

export const AdminDashboard: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  // Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Category>('News');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [tags, setTags] = useState('');
  const [status, setStatus] = useState<'published' | 'draft'>('published');
  const [showPreview, setShowPreview] = useState(false);

  const [activeTab, setActiveTab] = useState<'write' | 'list' | 'stats' | 'settings'>('write');
  const [posts, setPosts] = useState<any[]>([]);
  const [fetchingPosts, setFetchingPosts] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<Category | 'All'>('All');

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || post.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  useEffect(() => {
    console.log("AdminDashboard mounted, checking auth...");
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser && currentUser.email === "fmidradio@gmail.com") {
        console.log("Auth success:", currentUser.email);
        setUser(currentUser);
      } else {
        console.log("Auth failed or wrong email, redirecting...");
        navigate('/admin');
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [navigate]);

  useEffect(() => {
    if (activeTab === 'list' || activeTab === 'stats') {
      fetchPosts();
    }
  }, [activeTab]);

  const fetchPosts = async () => {
    console.log("Fetching posts for tab:", activeTab);
    setFetchingPosts(true);
    try {
      const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const postsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setPosts(postsData);
    } catch (err) {
      console.error("Error fetching posts:", err);
    } finally {
      setFetchingPosts(false);
    }
  };

  const handleTabChange = (tab: 'write' | 'list' | 'stats' | 'settings') => {
    console.log("Changing tab to:", tab);
    setActiveTab(tab);
    setIsMobileMenuOpen(false);
  };

  const handleDelete = async (postId: string) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus berita ini?")) {
      try {
        await deleteDoc(doc(db, 'posts', postId));
        setPosts(posts.filter(p => p.id !== postId));
      } catch (err) {
        alert("Gagal menghapus berita");
      }
    }
  };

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
        status,
        createdAt: serverTimestamp()
      });

      alert(status === 'published' ? "Artikel berhasil dipublikasikan!" : "Draft berhasil disimpan!");
      // Reset form
      setTitle('');
      setExcerpt('');
      setContent('');
      setImageUrl('');
      setVideoUrl('');
      setTags('');
      setActiveTab('list'); // Switch to list after publishing
    } catch (err: any) {
      alert("Gagal mempublikasikan: " + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center font-bold uppercase tracking-widest text-xs">Memvalidasi Akses...</div>;

  const NavItems = () => (
    <div className="space-y-1">
      <button 
        onClick={() => handleTabChange('write')}
        className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-bold text-sm transition-all duration-200 cursor-pointer group ${activeTab === 'write' ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
      >
        <div className="flex items-center gap-3">
          <Plus className={`h-4 w-4 transition-transform duration-300 ${activeTab === 'write' ? 'rotate-90' : 'group-hover:rotate-90'}`} /> 
          Tulis Artikel
        </div>
        {activeTab === 'write' && <motion.div layoutId="active-pill" className="h-1.5 w-1.5 rounded-full bg-white" />}
      </button>
      <button 
        onClick={() => handleTabChange('list')}
        className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-bold text-sm transition-all duration-200 cursor-pointer group ${activeTab === 'list' ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
      >
        <div className="flex items-center gap-3">
          <FileText className="h-4 w-4" /> 
          Semua Berita
        </div>
        {activeTab === 'list' && <motion.div layoutId="active-pill" className="h-1.5 w-1.5 rounded-full bg-white" />}
      </button>
      <button 
        onClick={() => handleTabChange('stats')}
        className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-bold text-sm transition-all duration-200 cursor-pointer group ${activeTab === 'stats' ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
      >
        <div className="flex items-center gap-3">
          <LayoutDashboard className="h-4 w-4" /> 
          Statistik
        </div>
        {activeTab === 'stats' && <motion.div layoutId="active-pill" className="h-1.5 w-1.5 rounded-full bg-white" />}
      </button>
      <button 
        onClick={() => handleTabChange('settings')}
        className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-bold text-sm transition-all duration-200 cursor-pointer group ${activeTab === 'settings' ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
      >
        <div className="flex items-center gap-3">
          <Settings className="h-4 w-4" /> 
          Pengaturan
        </div>
        {activeTab === 'settings' && <motion.div layoutId="active-pill" className="h-1.5 w-1.5 rounded-full bg-white" />}
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden bg-gray-950 text-white p-5 flex justify-between items-center sticky top-0 z-50 border-b border-white/5">
        <h2 className="text-xl font-black tracking-tighter uppercase flex items-center gap-2">
          <div className="h-6 w-1 bg-red-600 rounded-full" />
          Warta<span className="text-red-600">Admin</span>
        </h2>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 bg-white/5 hover:bg-white/10 rounded-xl transition-colors">
          {isMobileMenuOpen ? <LogOut className="h-5 w-5 rotate-90 text-red-500" /> : <LayoutDashboard className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="md:hidden fixed inset-0 bg-gray-950 z-40 p-6 pt-24 flex flex-col gap-2"
          >
            <NavItems />
            <div className="mt-auto pt-6 border-t border-white/5">
              <button onClick={() => auth.signOut()} className="w-full flex items-center gap-3 px-4 py-4 text-red-400 font-bold text-sm bg-red-500/5 rounded-xl">
                <LogOut className="h-4 w-4" /> Keluar dari Sesi
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <aside className="w-72 bg-gray-950 text-white hidden md:flex flex-col sticky top-0 h-screen border-r border-white/5">
        <div className="p-8">
          <h2 className="text-2xl font-black tracking-tighter uppercase flex items-center gap-2">
            <div className="h-8 w-1.5 bg-red-600 rounded-full" />
            Warta<span className="text-red-600">Admin</span>
          </h2>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <NavItems />
        </nav>
        <div className="p-6 border-t border-white/5">
          <div className="bg-white/5 rounded-2xl p-4 mb-4">
            <div className="flex items-center gap-3">
              <img src={user?.photoURL} className="h-10 w-10 rounded-xl border border-white/10" alt="" />
              <div className="overflow-hidden">
                <p className="text-xs font-black truncate">{user?.displayName}</p>
                <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">Super Admin</p>
              </div>
            </div>
          </div>
          <button 
            onClick={() => auth.signOut()}
            className="w-full flex items-center gap-3 px-4 py-3 text-gray-500 hover:text-red-400 font-bold text-sm transition-all rounded-xl hover:bg-red-500/5"
          >
            <LogOut className="h-4 w-4" /> Keluar
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h1 className="text-2xl md:text-4xl font-black tracking-tighter uppercase">
                {activeTab === 'write' && <>Buat Artikel <span className="text-red-600">Baru</span></>}
                {activeTab === 'list' && <>Semua <span className="text-red-600">Berita</span></>}
                {activeTab === 'stats' && <>Statistik <span className="text-red-600">Website</span></>}
                {activeTab === 'settings' && <>Pengaturan <span className="text-red-600">Admin</span></>}
              </h1>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mt-1">
                {activeTab === 'write' && "Tulis dan publikasikan berita terbaru Anda"}
                {activeTab === 'list' && `Mengelola ${posts.length} artikel yang telah diterbitkan`}
                {activeTab === 'stats' && "Pantau performa dan interaksi pembaca"}
                {activeTab === 'settings' && "Konfigurasi identitas dan keamanan portal"}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100">
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Server Online</span>
              </div>
              <div className="flex items-center gap-3 bg-white p-2 pr-4 rounded-full shadow-sm border border-gray-100">
                <img src={user?.photoURL} className="h-8 w-8 rounded-full border-2 border-red-50" alt="" />
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{user?.displayName}</span>
              </div>
            </div>
          </header>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'write' && (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <Card className="border-none shadow-xl shadow-gray-200/50 rounded-2xl overflow-hidden">
                    <CardContent className="p-6 md:p-10 space-y-8">
                      <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 flex items-center gap-2">
                          <div className="h-1 w-1 rounded-full bg-red-600" /> Judul Berita
                        </label>
                        <input 
                          required
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          placeholder="Masukkan judul yang memikat pembaca..."
                          className="w-full text-2xl md:text-4xl font-black border-none focus:ring-0 outline-none placeholder:text-gray-200 tracking-tight"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-3">
                          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 flex items-center gap-2">
                            <div className="h-1 w-1 rounded-full bg-red-600" /> Kategori
                          </label>
                          <select 
                            value={category}
                            onChange={(e) => setCategory(e.target.value as Category)}
                            className="w-full bg-gray-50 border-2 border-transparent focus:border-red-100 rounded-xl px-5 py-4 font-bold text-sm outline-none transition-all appearance-none cursor-pointer"
                          >
                            {categories.map(c => <option key={c} value={c}>{c}</option>)}
                          </select>
                        </div>
                        <div className="space-y-3">
                          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 flex items-center gap-2">
                            <div className="h-1 w-1 rounded-full bg-red-600" /> Tags
                          </label>
                          <input 
                            value={tags}
                            onChange={(e) => setTags(e.target.value)}
                            placeholder="AI, Teknologi, Viral"
                            className="w-full bg-gray-50 border-2 border-transparent focus:border-red-100 rounded-xl px-5 py-4 font-bold text-sm outline-none transition-all"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-3">
                          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 flex items-center gap-2">
                            <div className="h-1 w-1 rounded-full bg-red-600" /> Media Gambar
                          </label>
                          <div className="relative group">
                            <ImageIcon className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-red-600 transition-colors" />
                            <input 
                              value={imageUrl}
                              onChange={(e) => setImageUrl(e.target.value)}
                              placeholder="URL Gambar (Opsional)"
                              className="w-full bg-gray-50 border-2 border-transparent focus:border-red-100 rounded-xl pl-14 pr-5 py-4 font-bold text-sm outline-none transition-all"
                            />
                          </div>
                        </div>
                        <div className="space-y-3">
                          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 flex items-center gap-2">
                            <div className="h-1 w-1 rounded-full bg-red-600" /> Media Video
                          </label>
                          <div className="relative group">
                            <Send className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-red-600 transition-colors" />
                            <input 
                              value={videoUrl}
                              onChange={(e) => setVideoUrl(e.target.value)}
                              placeholder="URL YouTube Embed"
                              className="w-full bg-gray-50 border-2 border-transparent focus:border-red-100 rounded-xl pl-14 pr-5 py-4 font-bold text-sm outline-none transition-all"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 flex items-center gap-2">
                          <div className="h-1 w-1 rounded-full bg-red-600" /> Ringkasan Singkat
                        </label>
                        <textarea 
                          required
                          value={excerpt}
                          onChange={(e) => setExcerpt(e.target.value)}
                          rows={2}
                          placeholder="Berikan ringkasan yang membuat orang penasaran..."
                          className="w-full bg-gray-50 border-2 border-transparent focus:border-red-100 rounded-xl px-5 py-4 font-bold text-sm outline-none transition-all resize-none"
                        />
                      </div>

                      <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 flex items-center gap-2">
                          <div className="h-1 w-1 rounded-full bg-red-600" /> Konten Artikel
                        </label>
                        <div className="bg-gray-900 rounded-2xl p-1">
                          <textarea 
                            required
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            rows={12}
                            placeholder="<p>Mulai menulis di sini...</p>"
                            className="w-full bg-gray-900 text-gray-300 border-none rounded-xl px-6 py-6 font-mono text-sm outline-none focus:ring-0 scrollbar-hide"
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <div className="flex flex-col md:flex-row justify-end gap-4 pt-4">
                    <Button 
                      type="button"
                      onClick={() => setShowPreview(true)}
                      variant="ghost" 
                      className="font-black uppercase tracking-widest text-[10px] px-8 py-6 rounded-xl hover:bg-gray-100"
                    >
                      Pratinjau
                    </Button>
                    <Button 
                      type="button"
                      onClick={() => { setStatus('draft'); }}
                      disabled={submitting}
                      className="bg-gray-200 hover:bg-gray-300 text-gray-900 font-black px-8 py-6 rounded-xl uppercase tracking-widest text-[10px] transition-all"
                    >
                      Simpan Draft
                    </Button>
                    <Button 
                      type="submit" 
                      onClick={() => setStatus('published')}
                      disabled={submitting}
                      className="bg-red-600 hover:bg-red-700 text-white font-black px-10 py-6 rounded-xl uppercase tracking-widest flex items-center gap-3 shadow-2xl shadow-red-600/30 transition-all active:scale-95"
                    >
                      {submitting ? (
                        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
                          <LayoutDashboard className="h-4 w-4" />
                        </motion.div>
                      ) : (
                        <><Send className="h-4 w-4" /> Publikasikan</>
                      )}
                    </Button>
                  </div>
                </form>
              )}

              {activeTab === 'list' && (
                <div className="space-y-6">
                  <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-gray-50">
                    <div className="relative w-full md:w-96">
                      <LayoutDashboard className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-300" />
                      <input 
                        type="text"
                        placeholder="Cari judul berita..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-gray-50 border-none rounded-xl pl-12 pr-4 py-3 font-bold text-sm outline-none focus:ring-1 focus:ring-red-100"
                      />
                    </div>
                    <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto scrollbar-hide pb-2 md:pb-0">
                      <button 
                        onClick={() => setFilterCategory('All')}
                        className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${filterCategory === 'All' ? 'bg-red-600 text-white' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'}`}
                      >
                        Semua
                      </button>
                      {categories.map(c => (
                        <button 
                          key={c}
                          onClick={() => setFilterCategory(c)}
                          className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${filterCategory === c ? 'bg-red-600 text-white' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'}`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>

                  {fetchingPosts ? (
                    <div className="flex flex-col items-center justify-center py-24 gap-4">
                      <motion.div 
                        animate={{ rotate: 360 }} 
                        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                        className="h-12 w-12 border-4 border-red-100 border-t-red-600 rounded-full"
                      />
                      <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Sinkronisasi Data...</p>
                    </div>
                  ) : filteredPosts.length === 0 ? (
                    <Card className="border-none shadow-xl shadow-gray-200/50 rounded-2xl">
                      <CardContent className="p-20 text-center">
                        <div className="h-20 w-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                          <FileText className="h-8 w-8 text-gray-200" />
                        </div>
                        <h3 className="font-black text-xl mb-2">Tidak Ditemukan</h3>
                        <p className="text-gray-400 text-sm mb-8">Tidak ada berita yang sesuai dengan pencarian Anda.</p>
                        <Button onClick={() => { setSearchTerm(''); setFilterCategory('All'); }} className="bg-gray-900 text-white font-black px-8 py-4 rounded-xl uppercase tracking-widest text-[10px]">
                          Reset Pencarian
                        </Button>
                      </CardContent>
                    </Card>
                  ) : (
                    <div className="grid gap-6">
                      {filteredPosts.map((post, index) => (
                        <motion.div
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          key={post.id}
                        >
                          <Card className="border-none shadow-xl shadow-gray-200/40 rounded-2xl overflow-hidden group hover:shadow-2xl hover:shadow-gray-200/60 transition-all duration-300">
                            <CardContent className="p-0 flex flex-col md:flex-row">
                              <div className="w-full md:w-64 h-48 md:h-auto relative overflow-hidden">
                                <img 
                                  src={post.image} 
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                                  alt={post.title} 
                                />
                                <div className="absolute top-4 left-4 flex gap-2">
                                  <span className="text-[9px] font-black uppercase tracking-widest px-3 py-1.5 bg-white/90 backdrop-blur-sm text-red-600 rounded-lg shadow-sm">
                                    {post.category}
                                  </span>
                                  {post.status === 'draft' && (
                                    <span className="text-[9px] font-black uppercase tracking-widest px-3 py-1.5 bg-gray-900/90 backdrop-blur-sm text-white rounded-lg shadow-sm">
                                      Draft
                                    </span>
                                  )}
                                </div>
                              </div>
                              <div className="flex-1 p-6 md:p-8 flex flex-col justify-between">
                                <div>
                                  <div className="flex items-center gap-3 mb-4">
                                    <div className="flex items-center gap-1.5">
                                      <Users className="h-3 w-3 text-gray-300" />
                                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                        {post.author}
                                      </span>
                                    </div>
                                    <div className="h-1 w-1 rounded-full bg-gray-200" />
                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                      {post.date}
                                    </span>
                                  </div>
                                  <h3 className="font-black text-xl md:text-2xl leading-tight mb-4 group-hover:text-red-600 transition-colors">
                                    {post.title}
                                  </h3>
                                  <p className="text-gray-400 text-sm line-clamp-2 mb-6 font-medium leading-relaxed">
                                    {post.excerpt}
                                  </p>
                                </div>
                                <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                                  <div className="flex gap-2">
                                    {post.tags?.slice(0, 2).map((tag: string) => (
                                      <span key={tag} className="text-[9px] font-bold text-gray-300 uppercase tracking-widest">#{tag}</span>
                                    ))}
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Button 
                                      variant="ghost" 
                                      size="icon"
                                      onClick={() => window.open(`/article/${post.slug}`, '_blank')}
                                      className="h-10 w-10 rounded-xl text-gray-400 hover:text-red-600 hover:bg-red-50 transition-all"
                                    >
                                      <ExternalLink className="h-4 w-4" />
                                    </Button>
                                    <Button 
                                      variant="ghost" 
                                      size="icon"
                                      onClick={() => handleDelete(post.id)}
                                      className="h-10 w-10 rounded-xl text-gray-400 hover:text-red-600 hover:bg-red-50 transition-all"
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'stats' && (
                <div className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="border-none shadow-xl shadow-gray-200/50 rounded-2xl p-8 bg-white relative overflow-hidden group">
                      <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <FileText className="h-32 w-32" />
                      </div>
                      <div className="h-12 w-12 bg-red-50 rounded-2xl flex items-center justify-center mb-6">
                        <FileText className="h-6 w-6 text-red-600" />
                      </div>
                      <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2">Total Berita</h3>
                      <p className="text-5xl font-black tracking-tighter">{posts.length}</p>
                    </Card>
                    
                    <Card className="border-none shadow-xl shadow-gray-200/50 rounded-2xl p-8 bg-white relative overflow-hidden group">
                      <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <Users className="h-32 w-32" />
                      </div>
                      <div className="h-12 w-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
                        <Users className="h-6 w-6 text-blue-600" />
                      </div>
                      <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2">Total Pembaca</h3>
                      <p className="text-5xl font-black tracking-tighter">1.2K</p>
                    </Card>

                    <Card className="border-none shadow-xl shadow-gray-200/50 rounded-2xl p-8 bg-white relative overflow-hidden group">
                      <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <MessageSquare className="h-32 w-32" />
                      </div>
                      <div className="h-12 w-12 bg-green-50 rounded-2xl flex items-center justify-center mb-6">
                        <MessageSquare className="h-6 w-6 text-green-600" />
                      </div>
                      <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2">Komentar</h3>
                      <p className="text-5xl font-black tracking-tighter">48</p>
                    </Card>
                  </div>

                  <Card className="border-none shadow-xl shadow-gray-200/50 rounded-2xl overflow-hidden">
                    <CardHeader className="p-8 border-b border-gray-50 bg-white">
                      <CardTitle className="text-sm font-black uppercase tracking-widest flex items-center gap-3">
                        <Bell className="h-4 w-4 text-red-600" /> Aktivitas Terbaru
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="divide-y divide-gray-50">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                            <div className="flex items-center gap-4">
                              <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                                <Plus className="h-4 w-4 text-gray-400" />
                              </div>
                              <div>
                                <p className="text-sm font-bold">Artikel baru diterbitkan</p>
                                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest mt-1">2 jam yang lalu</p>
                              </div>
                            </div>
                            <ChevronRight className="h-4 w-4 text-gray-200" />
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {activeTab === 'settings' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="md:col-span-2 space-y-6">
                    <Card className="border-none shadow-xl shadow-gray-200/50 rounded-2xl overflow-hidden">
                      <CardHeader className="p-8 border-b border-gray-50">
                        <CardTitle className="text-sm font-black uppercase tracking-widest flex items-center gap-3">
                          <Globe className="h-4 w-4 text-red-600" /> Identitas Website
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-8 space-y-8">
                        <div className="space-y-3">
                          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Nama Portal Berita</label>
                          <input 
                            defaultValue="WartaNews" 
                            className="w-full bg-gray-50 border-2 border-transparent focus:border-red-100 rounded-xl px-5 py-4 font-bold text-sm outline-none transition-all" 
                          />
                        </div>
                        <div className="space-y-3">
                          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Slogan / Deskripsi</label>
                          <textarea 
                            defaultValue="Portal Berita Terpercaya & Terupdate" 
                            rows={3}
                            className="w-full bg-gray-50 border-2 border-transparent focus:border-red-100 rounded-xl px-5 py-4 font-bold text-sm outline-none transition-all resize-none" 
                          />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Email Kontak</label>
                            <input 
                              defaultValue="info@wartanews.com" 
                              className="w-full bg-gray-50 border-2 border-transparent focus:border-red-100 rounded-xl px-5 py-4 font-bold text-sm outline-none transition-all" 
                            />
                          </div>
                          <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Telepon</label>
                            <input 
                              defaultValue="+62 812 3456 7890" 
                              className="w-full bg-gray-50 border-2 border-transparent focus:border-red-100 rounded-xl px-5 py-4 font-bold text-sm outline-none transition-all" 
                            />
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-none shadow-xl shadow-gray-200/50 rounded-2xl overflow-hidden">
                      <CardHeader className="p-8 border-b border-gray-50">
                        <CardTitle className="text-sm font-black uppercase tracking-widest flex items-center gap-3">
                          <Shield className="h-4 w-4 text-red-600" /> Keamanan Admin
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-8 space-y-8">
                        <div className="space-y-3">
                          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Email Admin Utama</label>
                          <input 
                            defaultValue={user?.email} 
                            disabled 
                            className="w-full bg-gray-100 border-none rounded-xl px-5 py-4 font-bold text-sm outline-none opacity-50 cursor-not-allowed" 
                          />
                        </div>
                        <div className="flex items-center justify-between p-4 bg-red-50 rounded-xl border border-red-100">
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 bg-red-600 rounded-lg flex items-center justify-center">
                              <Shield className="h-4 w-4 text-white" />
                            </div>
                            <div>
                              <p className="text-xs font-black uppercase tracking-widest text-red-600">Maintenance Mode</p>
                              <p className="text-[10px] text-red-400 font-bold">Nonaktifkan akses publik sementara</p>
                            </div>
                          </div>
                          <div className="h-6 w-12 bg-gray-200 rounded-full relative cursor-pointer">
                            <div className="h-5 w-5 bg-white rounded-full absolute left-0.5 top-0.5 shadow-sm" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="space-y-6">
                    <Card className="border-none shadow-xl shadow-gray-200/50 rounded-2xl overflow-hidden sticky top-8">
                      <CardContent className="p-8 space-y-6">
                        <div className="text-center pb-6 border-b border-gray-50">
                          <div className="h-24 w-24 rounded-full border-4 border-red-50 mx-auto mb-4 overflow-hidden shadow-lg">
                            <img src={user?.photoURL} className="w-full h-full object-cover" alt="" />
                          </div>
                          <h3 className="font-black text-lg">{user?.displayName}</h3>
                          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-red-600 mt-1">Administrator</p>
                        </div>
                        <div className="space-y-4">
                          <Button className="w-full bg-gray-900 hover:bg-black text-white font-black py-6 rounded-xl uppercase tracking-widest text-[10px] shadow-xl shadow-gray-900/20 transition-all active:scale-95">
                            Simpan Perubahan
                          </Button>
                          <Button variant="ghost" className="w-full text-gray-400 font-black py-6 rounded-xl uppercase tracking-widest text-[10px] hover:text-red-600 hover:bg-red-50">
                            Reset Pengaturan
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Preview Modal */}
          <AnimatePresence>
            {showPreview && (
              <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setShowPreview(false)}
                  className="absolute inset-0 bg-gray-950/80 backdrop-blur-sm"
                />
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 20 }}
                  className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-full"
                >
                  <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 bg-red-600 rounded-lg flex items-center justify-center">
                        <Globe className="h-4 w-4 text-white" />
                      </div>
                      <h3 className="font-black text-sm uppercase tracking-widest">Pratinjau Artikel</h3>
                    </div>
                    <button 
                      onClick={() => setShowPreview(false)}
                      className="h-10 w-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
                    >
                      <Plus className="h-5 w-5 rotate-45" />
                    </button>
                  </div>
                  <div className="flex-1 overflow-y-auto p-6 md:p-12 scrollbar-hide">
                    <div className="max-w-3xl mx-auto space-y-8">
                      <div className="space-y-4">
                        <span className="px-3 py-1.5 bg-red-600 text-white text-[10px] font-black uppercase tracking-widest rounded-lg">
                          {category}
                        </span>
                        <h1 className="text-3xl md:text-5xl font-black tracking-tighter leading-tight">
                          {title || "Judul Artikel Anda Akan Muncul di Sini"}
                        </h1>
                        <div className="flex items-center gap-4 text-gray-400">
                          <span className="text-xs font-bold uppercase tracking-widest">{user?.displayName}</span>
                          <div className="h-1 w-1 rounded-full bg-gray-200" />
                          <span className="text-xs font-bold uppercase tracking-widest">{new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                        </div>
                      </div>
                      
                      <div className="aspect-video w-full rounded-2xl overflow-hidden bg-gray-100">
                        <img 
                          src={imageUrl || `https://picsum.photos/seed/preview/1200/675`} 
                          className="w-full h-full object-cover" 
                          alt="" 
                        />
                      </div>

                      <div className="prose prose-lg max-w-none font-medium leading-relaxed text-gray-600">
                        <div dangerouslySetInnerHTML={{ __html: content || "<p className='text-gray-300 italic'>Isi konten artikel akan muncul di sini...</p>" }} />
                      </div>

                      <div className="flex flex-wrap gap-2 pt-8 border-t border-gray-100">
                        {tags.split(',').map(tag => tag.trim() && (
                          <span key={tag} className="px-3 py-1 bg-gray-50 text-gray-400 text-[10px] font-bold uppercase tracking-widest rounded-full">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-center">
                    <Button 
                      onClick={() => setShowPreview(false)}
                      className="bg-gray-900 text-white font-black px-12 py-4 rounded-xl uppercase tracking-widest text-[10px]"
                    >
                      Kembali ke Editor
                    </Button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};
