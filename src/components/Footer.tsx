import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Mail, MapPin, Phone, Send } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-950 text-white pt-32 pb-16 overflow-hidden relative">
      {/* Decorative background element */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-red-600/5 rounded-full -mr-64 -mb-64 blur-[150px]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-20 mb-24">
          <div className="md:col-span-5">
            <Link to="/" className="text-4xl md:text-5xl font-black tracking-tighter text-white flex items-center gap-2 mb-10 group">
              WARTA<span className="text-red-600 group-hover:text-red-500 transition-colors">NEWS</span>
            </Link>
            <p className="text-gray-400 max-w-md leading-relaxed mb-12 font-medium text-lg">
              WartaNews adalah portal berita terpercaya yang menyajikan informasi terkini dari berbagai penjuru dunia. Kami berkomitmen memberikan berita yang akurat, tajam, dan terpercaya.
            </p>
            <div className="flex gap-5">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-14 h-14 rounded-[1.25rem] bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-red-600 hover:border-red-600 transition-all shadow-2xl active:scale-95"
                >
                  <Icon className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] mb-10 text-red-600">Kategori</h4>
            <ul className="space-y-5 text-sm text-gray-400 font-bold">
              {['News', 'Technology', 'Sports', 'Entertainment', 'Business'].map((cat) => (
                <li key={cat}>
                  <Link to={`/category/${cat.toLowerCase()}`} className="hover:text-white transition-colors flex items-center gap-3 group">
                    <span className="w-1.5 h-1.5 bg-red-600 rounded-full opacity-0 group-hover:opacity-100 transition-all" /> 
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] mb-10 text-red-600">Informasi</h4>
            <ul className="space-y-5 text-sm text-gray-400 font-bold">
              {['Tentang Kami', 'Kontak', 'Kebijakan Privasi', 'Syarat & Ketentuan', 'Redaksi'].map((info) => (
                <li key={info}>
                  <Link to={`/${info.toLowerCase().replace(/ /g, '-')}`} className="hover:text-white transition-colors flex items-center gap-3 group">
                    <span className="w-1.5 h-1.5 bg-red-600 rounded-full opacity-0 group-hover:opacity-100 transition-all" /> 
                    {info}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] mb-10 text-red-600">Kontak Kami</h4>
            <ul className="space-y-8 text-sm text-gray-400 font-bold">
              <li className="flex items-start gap-5">
                <MapPin className="h-6 w-6 text-red-600 flex-shrink-0" />
                <span className="leading-relaxed">Jl. Raya News No. 123, Jakarta Selatan, Indonesia</span>
              </li>
              <li className="flex items-center gap-5">
                <Phone className="h-6 w-6 text-red-600 flex-shrink-0" />
                <span>+62 21 1234 5678</span>
              </li>
              <li className="flex items-center gap-5">
                <Mail className="h-6 w-6 text-red-600 flex-shrink-0" />
                <span>redaksi@wartanews.co</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-10">
            <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.3em]">
              © 2026 WARTA<span className="text-red-600">NEWS</span>. ALL RIGHTS RESERVED.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-10 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">
            <Link to="/sitemap" className="hover:text-white transition-colors">Sitemap</Link>
            <Link to="/rss" className="hover:text-white transition-colors">RSS Feed</Link>
            <Link to="/ads" className="hover:text-white transition-colors">Advertise</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
