import React from 'react';
import { Link } from 'react-router-dom';
import { mockNews } from '@/src/data/mockNews';
import { AdBanner } from './AdBanner';
import { Card, CardContent } from '@/components/ui/card';
import { NewsCard } from './NewsCard';
import { Mail, ChevronRight } from 'lucide-react';
import { Category } from '@/src/types';

const categories: Category[] = ['Trending', 'News', 'Entertainment', 'Sports', 'Technology', 'Business', 'Lifestyle'];

export const Sidebar: React.FC = () => {
  const popularPosts = mockNews.slice(0, 5);

  return (
    <aside className="space-y-12">
      {/* Popular Posts */}
      <div>
        <div className="flex items-center justify-between mb-8 border-b-2 border-gray-950 pb-4">
          <h3 className="text-xl font-black uppercase tracking-tighter">Berita Populer</h3>
        </div>
        <div className="space-y-2">
          {popularPosts.map((post) => (
            <NewsCard key={post.id} post={post} variant="sidebar" />
          ))}
        </div>
      </div>

      {/* Ad Space */}
      <AdBanner type="sidebar" />

      {/* Categories */}
      <div>
        <div className="flex items-center justify-between mb-8 border-b-2 border-gray-950 pb-4">
          <h3 className="text-xl font-black uppercase tracking-tighter">Kategori</h3>
        </div>
        <div className="grid grid-cols-1 gap-3">
          {categories.map((cat) => (
            <Link 
              key={cat} 
              to={`/category/${cat.toLowerCase()}`}
              className="flex items-center justify-between p-5 bg-white hover:bg-gray-950 hover:text-white rounded-[1.25rem] transition-all group shadow-sm border border-gray-100"
            >
              <span className="text-[10px] font-black uppercase tracking-[0.3em]">{cat}</span>
              <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-red-600 transition-colors" />
            </Link>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <Card className="bg-gray-950 text-white border-none overflow-hidden rounded-[2rem] shadow-2xl relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/20 rounded-full -mr-16 -mt-16 blur-3xl" />
        <CardContent className="p-10 relative z-10">
          <div className="h-14 w-14 bg-red-600 rounded-[1.25rem] flex items-center justify-center mb-8 shadow-lg shadow-red-600/20">
            <Mail className="h-7 w-7 text-white" />
          </div>
          <h3 className="text-2xl font-black uppercase tracking-tighter mb-4 leading-tight">Berlangganan Newsletter</h3>
          <p className="text-sm text-gray-400 mb-10 font-medium leading-relaxed">Dapatkan update berita terkini langsung di kotak masuk email Anda setiap pagi.</p>
          <div className="space-y-4">
            <input 
              type="email" 
              placeholder="Alamat Email Anda" 
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-sm font-bold focus:ring-2 focus:ring-red-600 outline-none transition-all"
            />
            <button className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-5 rounded-2xl transition-all text-[10px] uppercase tracking-[0.3em] shadow-2xl shadow-red-600/20 active:scale-95">
              Daftar Sekarang
            </button>
          </div>
        </CardContent>
      </Card>
    </aside>
  );
};
