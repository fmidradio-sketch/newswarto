import React from 'react';
import { Link } from 'react-router-dom';
import { NewsPost } from '@/src/types';
import { Badge } from '@/components/ui/badge';
import { Calendar, User, Play, Clock } from 'lucide-react';

interface NewsCardProps {
  post: NewsPost;
  variant?: 'horizontal' | 'vertical' | 'hero' | 'sidebar';
}

export const NewsCard: React.FC<NewsCardProps> = ({ post, variant = 'vertical' }) => {
  if (variant === 'hero') {
    return (
      <article className="group relative block w-full aspect-[16/9] overflow-hidden rounded-3xl bg-gray-900 shadow-2xl">
        <Link to={`/article/${post.slug}`}>
          <img 
            src={post.image} 
            alt={post.title} 
            className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
          {post.videoUrl && (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-red-600/90 rounded-full flex items-center justify-center text-white backdrop-blur-sm group-hover:scale-110 transition-transform shadow-2xl ring-8 ring-white/10">
              <Play className="h-10 w-10 fill-current ml-1" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/20 to-transparent p-6 md:p-12 flex flex-col justify-end">
            <div className="flex items-center gap-4 mb-6">
              <span className="bg-red-600 text-white text-[10px] font-black uppercase tracking-[0.2em] px-4 py-2 rounded-xl shadow-lg shadow-red-600/20">
                {post.category}
              </span>
              <div className="flex items-center gap-2 text-[10px] font-black text-white/80 uppercase tracking-[0.2em]">
                <Clock className="h-3 w-3 text-red-500" /> {post.date}
              </div>
            </div>
            <h2 className="text-2xl md:text-5xl font-black text-white leading-[1.1] tracking-tighter mb-8 group-hover:text-red-400 transition-colors drop-shadow-2xl max-w-4xl">
              {post.title}
            </h2>
            <div className="flex items-center gap-6 text-[10px] font-black text-white/60 uppercase tracking-[0.2em]">
              <span className="flex items-center gap-2.5"><User className="h-3.5 w-3.5 text-red-500" /> {post.author}</span>
            </div>
          </div>
        </Link>
      </article>
    );
  }

  if (variant === 'horizontal') {
    return (
      <article className="group flex flex-col sm:flex-row gap-8 py-10 border-b border-gray-100 last:border-0">
        <Link to={`/article/${post.slug}`} className="relative w-full sm:w-80 aspect-[16/9] overflow-hidden rounded-3xl bg-gray-100 flex-shrink-0 shadow-xl shadow-gray-200/40">
          <img 
            src={post.image} 
            alt={post.title} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          {post.videoUrl && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/30 transition-colors">
              <div className="w-14 h-14 bg-red-600 rounded-full flex items-center justify-center text-white shadow-2xl ring-4 ring-white/20">
                <Play className="h-6 w-6 fill-current ml-1" />
              </div>
            </div>
          )}
        </Link>
        <div className="flex flex-col justify-center flex-1">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-red-600 bg-red-50 px-3 py-1.5 rounded-lg">
              {post.category}
            </span>
            <span className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] flex items-center gap-2">
              <Clock className="h-3 w-3" /> {post.date}
            </span>
          </div>
          <Link to={`/article/${post.slug}`}>
            <h3 className="text-xl md:text-3xl font-black leading-tight tracking-tighter mb-4 group-hover:text-red-600 transition-colors">
              {post.title}
            </h3>
          </Link>
          <p className="text-sm text-gray-500 line-clamp-2 mb-8 font-medium leading-relaxed max-w-2xl">
            {post.excerpt}
          </p>
          <div className="flex items-center gap-4 text-[9px] font-black text-gray-400 uppercase tracking-[0.2em]">
            <span className="flex items-center gap-2"><User className="h-3.5 w-3.5 text-red-600" /> {post.author}</span>
          </div>
        </div>
      </article>
    );
  }

  if (variant === 'sidebar') {
    return (
      <article className="group flex gap-5 py-5 border-b border-gray-50 last:border-0">
        <Link to={`/article/${post.slug}`} className="relative w-24 h-24 overflow-hidden rounded-2xl bg-gray-100 flex-shrink-0 shadow-sm">
          <img 
            src={post.image} 
            alt={post.title} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
        </Link>
        <div className="flex flex-col justify-center">
          <Link to={`/article/${post.slug}`}>
            <h4 className="text-sm font-black leading-tight tracking-tight group-hover:text-red-600 transition-colors line-clamp-2 mb-2">
              {post.title}
            </h4>
          </Link>
          <div className="flex items-center gap-3 text-[8px] font-black text-gray-400 uppercase tracking-[0.2em]">
            <span className="text-red-600">{post.category}</span>
            <span className="w-1 h-1 bg-gray-200 rounded-full"></span>
            <span>{post.date}</span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group block">
      <Link to={`/article/${post.slug}`}>
        <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-gray-100 mb-6 shadow-xl shadow-gray-200/40">
          <img 
            src={post.image} 
            alt={post.title} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          {post.videoUrl && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/30 transition-colors">
              <div className="w-14 h-14 bg-red-600 rounded-full flex items-center justify-center text-white shadow-2xl ring-4 ring-white/20">
                <Play className="h-6 w-6 fill-current ml-1" />
              </div>
            </div>
          )}
        </div>
        <div className="flex items-center gap-4 mb-4">
          <span className="text-[9px] font-black uppercase tracking-[0.2em] text-red-600">
            {post.category}
          </span>
          <span className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] flex items-center gap-2">
            <Clock className="h-3 w-3" /> {post.date}
          </span>
        </div>
        <h3 className="text-xl font-black leading-tight tracking-tighter group-hover:text-red-600 transition-colors mb-4 line-clamp-2">
          {post.title}
        </h3>
      </Link>
    </article>
  );
};
