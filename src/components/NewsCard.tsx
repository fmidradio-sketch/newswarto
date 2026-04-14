import React from 'react';
import { Link } from 'react-router-dom';
import { NewsPost } from '@/src/types';
import { Badge } from '@/components/ui/badge';
import { Calendar, User, Play } from 'lucide-react';

interface NewsCardProps {
  post: NewsPost;
  variant?: 'horizontal' | 'vertical' | 'hero';
}

export const NewsCard: React.FC<NewsCardProps> = ({ post, variant = 'vertical' }) => {
  if (variant === 'hero') {
    return (
      <Link to={`/article/${post.slug}`} className="group relative block w-full aspect-[16/9] overflow-hidden rounded-xl bg-gray-900">
        <img 
          src={post.image} 
          alt={post.title} 
          className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        {post.videoUrl && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-red-600/80 rounded-full flex items-center justify-center text-white backdrop-blur-sm group-hover:scale-110 transition-transform">
            <Play className="h-10 w-10 fill-current" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-6 md:p-12 flex flex-col justify-end">
          <Badge className="w-fit mb-4 bg-red-600 hover:bg-red-700 text-white border-none font-bold uppercase tracking-widest px-3 py-1">
            {post.category}
          </Badge>
          <h2 className="text-2xl md:text-5xl font-black text-white leading-tight tracking-tighter mb-4 group-hover:text-red-400 transition-colors">
            {post.title}
          </h2>
          <div className="flex items-center gap-6 text-xs font-bold text-gray-300 uppercase tracking-widest">
            <span className="flex items-center gap-2"><User className="h-3 w-3" /> {post.author}</span>
            <span className="flex items-center gap-2"><Calendar className="h-3 w-3" /> {post.date}</span>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === 'horizontal') {
    return (
      <Link to={`/article/${post.slug}`} className="group flex flex-col sm:flex-row gap-6 py-6 border-b border-gray-100 last:border-0">
        <div className="relative w-full sm:w-64 aspect-[16/9] overflow-hidden rounded-lg bg-gray-100 flex-shrink-0">
          <img 
            src={post.image} 
            alt={post.title} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
          {post.videoUrl && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
              <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white shadow-lg">
                <Play className="h-5 w-5 fill-current ml-0.5" />
              </div>
            </div>
          )}
        </div>
        <div className="flex flex-col justify-center">
          <Badge variant="outline" className="w-fit mb-2 text-[10px] font-bold uppercase tracking-widest text-red-600 border-red-100 bg-red-50">
            {post.category}
          </Badge>
          <h3 className="text-xl font-black leading-tight tracking-tighter mb-2 group-hover:text-red-600 transition-colors">
            {post.title}
          </h3>
          <p className="text-sm text-gray-500 line-clamp-2 mb-4 leading-relaxed">
            {post.excerpt}
          </p>
          <div className="flex items-center gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            <span>{post.author}</span>
            <span>•</span>
            <span>{post.date}</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/article/${post.slug}`} className="group block">
      <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-gray-100 mb-4">
        <img 
          src={post.image} 
          alt={post.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        {post.videoUrl && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
            <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white shadow-lg">
              <Play className="h-6 w-6 fill-current ml-0.5" />
            </div>
          </div>
        )}
      </div>
      <Badge variant="outline" className="mb-2 text-[10px] font-bold uppercase tracking-widest text-red-600 border-red-100 bg-red-50">
        {post.category}
      </Badge>
      <h3 className="text-lg font-black leading-tight tracking-tighter group-hover:text-red-600 transition-colors mb-2">
        {post.title}
      </h3>
      <div className="flex items-center gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
        <span>{post.date}</span>
      </div>
    </Link>
  );
};
