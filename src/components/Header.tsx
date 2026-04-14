import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Menu, Facebook, Twitter, Instagram, Youtube, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Category } from '@/src/types';

const categories: Category[] = ['Trending', 'News', 'Entertainment', 'Sports', 'Technology', 'Business', 'Lifestyle'];

export const Header: React.FC = () => {
  const [date, setDate] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    setDate(new Date().toLocaleDateString('id-ID', options));
  }, []);

  return (
    <header className="w-full bg-white z-50">
      {/* Top Bar */}
      <div className="bg-gray-900 text-white py-2 hidden md:block">
        <div className="container mx-auto px-4 flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2">
              <Calendar className="h-3 w-3 text-red-500" />
              {date}
            </span>
            <div className="h-3 w-[1px] bg-gray-700" />
            <Link to="/admin" className="hover:text-red-500 transition-colors">Admin Login</Link>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-red-500 transition-colors"><Facebook className="h-3 w-3" /></a>
            <a href="#" className="hover:text-red-500 transition-colors"><Twitter className="h-3 w-3" /></a>
            <a href="#" className="hover:text-red-500 transition-colors"><Instagram className="h-3 w-3" /></a>
            <a href="#" className="hover:text-red-500 transition-colors"><Youtube className="h-3 w-3" /></a>
          </div>
        </div>
      </div>

      {/* Main Logo Area */}
      <div className="container mx-auto px-4 py-10 flex flex-col md:flex-row items-center justify-between gap-10 border-b border-gray-100">
        <div className="flex items-center justify-between w-full md:w-auto">
          <Button 
            variant="ghost" 
            size="icon" 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="h-8 w-8" />
          </Button>
          <Link to="/" className="text-5xl md:text-6xl font-black tracking-tighter text-gray-950 flex items-center gap-1 group">
            WARTA<span className="text-red-600 group-hover:text-red-500 transition-colors">NEWS</span>
          </Link>
          <div className="md:hidden w-10" /> {/* Spacer for centering logo on mobile */}
        </div>

        {/* Ad Space Placeholder */}
        <div className="hidden lg:flex flex-1 max-w-2xl h-24 bg-gray-50 border border-gray-100 rounded-[2rem] items-center justify-center text-gray-300 font-black text-[10px] uppercase tracking-[0.3em] shadow-inner">
          Space Iklan 728 x 90
        </div>

        <div className="hidden md:flex items-center gap-6">
          <div className="relative group">
            <input 
              type="text" 
              placeholder="Cari berita..." 
              className="bg-gray-50 border-2 border-transparent focus:border-red-100 rounded-2xl pl-14 pr-8 py-4 text-sm font-bold focus:ring-0 outline-none w-48 lg:w-80 transition-all shadow-sm"
            />
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-red-600 transition-colors" />
          </div>
          <Button className="bg-red-600 hover:bg-red-700 text-white font-black px-8 py-7 rounded-2xl uppercase tracking-[0.2em] text-[10px] shadow-2xl shadow-red-600/20 active:scale-95 transition-all">
            Subscribe
          </Button>
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 shadow-sm overflow-x-auto no-scrollbar z-50">
        <div className="container mx-auto px-4">
          <ul className="flex items-center justify-center md:justify-start">
            <li>
              <Link to="/" className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-gray-950 hover:text-red-600 transition-all inline-block border-b-2 border-transparent hover:border-red-600">Home</Link>
            </li>
            {categories.map((cat) => (
              <li key={cat}>
                <Link 
                  to={`/category/${cat.toLowerCase()}`}
                  className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 hover:text-red-600 transition-all inline-block whitespace-nowrap border-b-2 border-transparent hover:border-red-600"
                >
                  {cat}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 z-[100] bg-white p-6 flex flex-col gap-6">
          <div className="flex justify-between items-center">
            <Link to="/" className="text-2xl font-black tracking-tighter text-gray-900">
              WARTA<span className="text-red-600">NEWS</span>
            </Link>
            <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(false)}>
              <Menu className="h-6 w-6 rotate-90" />
            </Button>
          </div>
          <div className="space-y-2">
            {categories.map((cat) => (
              <Link 
                key={cat}
                to={`/category/${cat.toLowerCase()}`}
                onClick={() => setIsMenuOpen(false)}
                className="block py-3 text-lg font-black uppercase tracking-widest border-b border-gray-50"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
