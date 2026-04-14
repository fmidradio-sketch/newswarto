import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="text-3xl font-black tracking-tighter text-gray-900 flex items-center gap-2 mb-6">
              WARTA<span className="text-red-600">NEWS</span>
            </Link>
            <p className="text-gray-500 max-w-md leading-relaxed mb-6">
              WartaNews adalah portal berita terpercaya yang menyajikan informasi terkini dari berbagai penjuru dunia. Kami berkomitmen memberikan berita yang akurat, tajam, dan terpercaya.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Youtube, Mail].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:text-red-600 hover:border-red-600 transition-all">
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-black uppercase tracking-wider mb-6">Kategori</h4>
            <ul className="space-y-3 text-sm text-gray-500 font-medium">
              <li><Link to="/category/news" className="hover:text-red-600 transition-colors">News</Link></li>
              <li><Link to="/category/technology" className="hover:text-red-600 transition-colors">Technology</Link></li>
              <li><Link to="/category/sports" className="hover:text-red-600 transition-colors">Sports</Link></li>
              <li><Link to="/category/entertainment" className="hover:text-red-600 transition-colors">Entertainment</Link></li>
              <li><Link to="/category/business" className="hover:text-red-600 transition-colors">Business</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-black uppercase tracking-wider mb-6">Informasi</h4>
            <ul className="space-y-3 text-sm text-gray-500 font-medium">
              <li><Link to="/about" className="hover:text-red-600 transition-colors">Tentang Kami</Link></li>
              <li><Link to="/contact" className="hover:text-red-600 transition-colors">Kontak</Link></li>
              <li><Link to="/privacy" className="hover:text-red-600 transition-colors">Kebijakan Privasi</Link></li>
              <li><Link to="/terms" className="hover:text-red-600 transition-colors">Syarat & Ketentuan</Link></li>
              <li><Link to="/redaksi" className="hover:text-red-600 transition-colors">Redaksi</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-50 flex flex-col md:row justify-between items-center gap-4">
          <p className="text-xs text-gray-400 font-medium">
            © 2026 WartaNews. All rights reserved.
          </p>
          <div className="flex gap-6 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            <Link to="/sitemap" className="hover:text-gray-600">Sitemap</Link>
            <Link to="/rss" className="hover:text-gray-600">RSS Feed</Link>
            <Link to="/ads" className="hover:text-gray-600">Advertise</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
