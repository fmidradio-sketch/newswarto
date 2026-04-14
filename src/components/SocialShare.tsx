import React from 'react';
import { Facebook, Twitter, Linkedin, Share2, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SocialShareProps {
  title: string;
  url: string;
}

export const SocialShare: React.FC<SocialShareProps> = ({ title, url }) => {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const shareLinks = [
    { name: 'Facebook', icon: Facebook, color: 'bg-[#1877F2]', href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}` },
    { name: 'Twitter', icon: Twitter, color: 'bg-[#1DA1F2]', href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}` },
    { name: 'WhatsApp', icon: MessageCircle, color: 'bg-[#25D366]', href: `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}` },
    { name: 'LinkedIn', icon: Linkedin, color: 'bg-[#0077B5]', href: `https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}` },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2 py-6 border-y border-gray-100 my-8">
      <span className="text-xs font-black uppercase tracking-widest text-gray-400 mr-2 flex items-center gap-2">
        <Share2 className="h-4 w-4" /> Share
      </span>
      {shareLinks.map((link) => (
        <a 
          key={link.name} 
          href={link.href} 
          target="_blank" 
          rel="noopener noreferrer"
          className={`${link.color} text-white p-2 rounded-full hover:opacity-90 transition-opacity flex items-center justify-center`}
        >
          <link.icon className="h-4 w-4" />
        </a>
      ))}
    </div>
  );
};
