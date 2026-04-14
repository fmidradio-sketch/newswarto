import React from 'react';

interface AdBannerProps {
  type: 'header' | 'sidebar' | 'in-article';
  className?: string;
}

export const AdBanner: React.FC<AdBannerProps> = ({ type, className }) => {
  const dimensions = {
    header: 'h-24 md:h-32 w-full max-w-4xl mx-auto',
    sidebar: 'h-[600px] w-full',
    'in-article': 'h-64 w-full my-8'
  };

  return (
    <div className={`bg-gray-50 border border-gray-100 flex items-center justify-center overflow-hidden rounded-2xl shadow-inner ${dimensions[type]} ${className}`}>
      <div className="text-center p-4">
        <div className="inline-block px-2 py-0.5 bg-gray-200 rounded text-[8px] font-black uppercase tracking-widest text-gray-500 mb-3">ADVERTISEMENT</div>
        <p className="text-xs font-bold text-gray-300 uppercase tracking-widest">
          {type === 'header' && 'Leaderboard 728x90'}
          {type === 'sidebar' && 'Skyscraper 300x600'}
          {type === 'in-article' && 'In-Article Responsive'}
        </p>
      </div>
    </div>
  );
};
