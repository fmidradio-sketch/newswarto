import React from 'react';
import { Facebook, Twitter, Linkedin, Share2, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SocialShareProps {
  title: string;
  url: string;
  variant?: 'horizontal' | 'vertical';
}

export const SocialShare: React.FC<SocialShareProps> = ({ title, url, variant = 'horizontal' }) => {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const shareLinks = [
    { name: 'Facebook', icon: Facebook, color: 'bg-[#1877F2]', href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}` },
    { name: 'Twitter', icon: Twitter, color: 'bg-[#1DA1F2]', href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}` },
    { name: 'WhatsApp', icon: MessageCircle, color: 'bg-[#25D366]', href: `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}` },
    { name: 'LinkedIn', icon: Linkedin, color: 'bg-[#0077B5]', href: `https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}` },
  ];

  if (variant === 'vertical') {
    return (
      <div className="flex flex-col items-center gap-3">
        <div className="flex flex-col items-center gap-1 mb-2">
          <Share2 className="h-4 w-4 text-gray-300" />
          <span className="text-[8px] font-black uppercase tracking-widest text-gray-400">Share</span>
        </div>
        {shareLinks.map((link) => (
          <a 
            key={link.name} 
            href={link.href} 
            target="_blank" 
            rel="noopener noreferrer"
            className={`${link.color} text-white p-3 rounded-2xl hover:scale-110 transition-all flex items-center justify-center shadow-lg shadow-black/5`}
            title={`Share on ${link.name}`}
          >
            <link.icon className="h-4 w-4" />
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3 py-8 border-y border-gray-100 my-12">
      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mr-4 flex items-center gap-2">
        <Share2 className="h-4 w-4 text-red-600" /> Bagikan Artikel
      </span>
      <div className="flex flex-wrap gap-2">
        {shareLinks.map((link) => (
          <a 
            key={link.name} 
            href={link.href} 
            target="_blank" 
            rel="noopener noreferrer"
            className={`${link.color} text-white px-5 py-2.5 rounded-2xl hover:scale-105 transition-all flex items-center gap-2 shadow-lg shadow-black/5 active:scale-95`}
          >
            <link.icon className="h-4 w-4" />
            <span className="text-[10px] font-black uppercase tracking-widest">{link.name}</span>
          </a>
        ))}
      </div>
    </div>
  );
};
