import React, { useState, useEffect } from 'react';
import { db, collection, getDocs, query, orderBy, limit, where } from '../lib/firebase';
import { mockNews } from '@/src/data/mockNews';
import { NewsCard } from '@/src/components/NewsCard';
import { Sidebar } from '@/src/components/Sidebar';
import { AdBanner } from '@/src/components/AdBanner';
import { NewsPost } from '../types';
import { ChevronRight, TrendingUp, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export const Home: React.FC = () => {
  const [posts, setPosts] = useState<NewsPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const q = query(
          collection(db, 'posts'), 
          where('status', '==', 'published'),
          orderBy('createdAt', 'desc'), 
          limit(20)
        );
        const querySnapshot = await getDocs(q);
        const fetchedPosts = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as NewsPost[];
        
        if (fetchedPosts.length > 0) {
          setPosts(fetchedPosts);
        } else {
          setPosts(mockNews);
        }
      } catch (err) {
        console.error("Error fetching posts:", err);
        setPosts(mockNews);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return (
    <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center gap-4">
      <div className="h-12 w-12 border-4 border-red-100 border-t-red-600 rounded-full animate-spin" />
      <p className="font-black uppercase tracking-widest text-xs text-gray-400">Memuat Berita Terkini...</p>
    </div>
  );

  const heroPost = posts[0];
  const subHeroPosts = posts.slice(1, 5);
  const latestPosts = posts.slice(5, 15);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Headlines / Breaking News Ticker */}
      <div className="bg-white border-y border-gray-100 mb-8 flex items-center overflow-hidden">
        <div className="bg-red-600 text-white px-4 py-2 text-[10px] font-black uppercase tracking-widest whitespace-nowrap flex items-center gap-2">
          <TrendingUp className="h-3 w-3" /> Breaking News
        </div>
        <div className="px-4 py-2 text-xs font-bold text-gray-600 truncate animate-pulse">
          {heroPost.title}
        </div>
      </div>

      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-16">
        <div className="lg:col-span-2">
          <NewsCard post={heroPost} variant="hero" />
        </div>
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
          {subHeroPosts.map((post) => (
            <NewsCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      <AdBanner type="header" className="mb-16" />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 space-y-16">
          {/* Latest News Section */}
          <section>
            <div className="flex items-center justify-between mb-10 border-b-2 border-gray-950 pb-4">
              <h2 className="text-3xl font-black uppercase tracking-tighter flex items-center gap-3">
                <Clock className="h-8 w-8 text-red-600" /> Berita Terkini
              </h2>
              <Link to="/category/news" className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-red-600 flex items-center gap-2 transition-colors">
                Lihat Semua <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="space-y-4">
              {latestPosts.map((post) => (
                <NewsCard key={post.id} post={post} variant="horizontal" />
              ))}
            </div>
            <div className="mt-16 text-center">
              <Button className="bg-gray-950 text-white hover:bg-red-600 font-black px-16 py-8 rounded-2xl uppercase tracking-[0.2em] text-[10px] transition-all shadow-2xl shadow-gray-950/20 active:scale-95">
                Muat Lebih Banyak
              </Button>
            </div>
          </section>

          {/* Category Section: Technology */}
          <section>
            <div className="flex items-center justify-between mb-10 border-b-2 border-gray-950 pb-4">
              <h2 className="text-3xl font-black uppercase tracking-tighter flex items-center gap-3">
                <span className="w-2.5 h-10 bg-red-600 inline-block rounded-full"></span> Teknologi
              </h2>
              <Link to="/category/technology" className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-red-600 flex items-center gap-2 transition-colors">
                Lihat Semua <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {posts.filter(p => p.category === 'Technology').slice(0, 4).map(post => (
                <NewsCard key={post.id} post={post} />
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-12">
          <Sidebar />
          <AdBanner type="sidebar" />
        </aside>
      </div>
    </div>
  );
};
