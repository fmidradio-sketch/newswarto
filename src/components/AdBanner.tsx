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
    <div className={`bg-gray-100 border border-dashed border-gray-300 flex items-center justify-center overflow-hidden rounded-lg ${dimensions[type]} ${className}`}>
      <div className="text-center">
        <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">Advertisement</p>
        <p className="text-sm font-medium text-gray-500">
          {type === 'header' && 'Leaderboard Ad (728x90)'}
          {type === 'sidebar' && 'Skyscraper Ad (300x600)'}
          {type === 'in-article' && 'In-Article Ad (Responsive)'}
        </p>
      </div>
    </div>
  );
};
