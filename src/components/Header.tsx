import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Menu, TrendingUp, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Category } from '@/src/types';

const categories: Category[] = ['Trending', 'News', 'Entertainment', 'Sports', 'Technology', 'Business', 'Lifestyle'];

export const Header: React.FC = () => {
  return (
    <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4 border-b border-gray-50">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
            <Link to="/" className="text-2xl font-black tracking-tighter text-gray-900 flex items-center gap-2">
              WARTA<span className="text-red-600">NEWS</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center gap-6 text-xs font-bold uppercase tracking-wider text-gray-500">
            <span className="flex items-center gap-1 text-red-600">
              <TrendingUp className="h-3 w-3" />
              Trending Now
            </span>
            <Link to="/category/technology" className="hover:text-gray-900 transition-colors">AI Revolution</Link>
            <Link to="/category/sports" className="hover:text-gray-900 transition-colors">Asia Cup 2026</Link>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon">
              <Search className="h-5 w-5" />
            </Button>
            <Link to="/admin">
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>
            </Link>
            <Button className="hidden sm:flex bg-gray-900 text-white hover:bg-gray-800 rounded-full px-6">
              Subscribe
            </Button>
          </div>
        </div>

        <nav className="hidden md:flex items-center justify-center py-3 gap-8 overflow-x-auto no-scrollbar">
          {categories.map((cat) => (
            <Link 
              key={cat} 
              to={`/category/${cat.toLowerCase()}`}
              className="text-sm font-bold text-gray-600 hover:text-red-600 transition-colors whitespace-nowrap uppercase tracking-wide"
            >
              {cat}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};
