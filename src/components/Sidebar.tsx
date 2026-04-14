import React from 'react';
import { Link } from 'react-router-dom';
import { mockNews } from '@/src/data/mockNews';
import { AdBanner } from './AdBanner';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export const Sidebar: React.FC = () => {
  const recentPosts = mockNews.slice(0, 4);

  return (
    <aside className="space-y-8">
      <div>
        <h3 className="text-lg font-black uppercase tracking-tighter mb-4 flex items-center gap-2">
          <span className="w-1 h-6 bg-red-600 inline-block"></span>
          Recent Posts
        </h3>
        <div className="space-y-4">
          {recentPosts.map((post) => (
            <Link key={post.id} to={`/article/${post.slug}`} className="group flex gap-4">
              <div className="w-20 h-20 flex-shrink-0 overflow-hidden rounded-md bg-gray-100">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col justify-center">
                <Badge variant="outline" className="w-fit text-[10px] mb-1 py-0 px-1.5 font-bold uppercase tracking-wider text-red-600 border-red-100 bg-red-50">
                  {post.category}
                </Badge>
                <h4 className="text-sm font-bold leading-tight group-hover:text-red-600 transition-colors line-clamp-2">
                  {post.title}
                </h4>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <AdBanner type="sidebar" />

      <Card className="bg-gray-900 text-white border-none overflow-hidden">
        <CardContent className="p-6">
          <h3 className="text-xl font-black uppercase tracking-tighter mb-2">Newsletter</h3>
          <p className="text-sm text-gray-400 mb-4">Dapatkan berita terbaru langsung di email Anda setiap hari.</p>
          <div className="space-y-2">
            <input 
              type="email" 
              placeholder="Email Anda" 
              className="w-full bg-gray-800 border-none rounded-md px-4 py-2 text-sm focus:ring-1 focus:ring-red-600 outline-none"
            />
            <button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 rounded-md transition-colors text-sm uppercase tracking-wider">
              Daftar Sekarang
            </button>
          </div>
        </CardContent>
      </Card>
    </aside>
  );
};
