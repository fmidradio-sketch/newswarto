import React from 'react';

export const GoogleNewsSchema: React.FC = () => {
  return (
    <>
      <meta name="googlebot-news" content="index,follow" />
      <meta name="googlebot" content="index,follow" />
      <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="WartaNews" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="news_keywords" content="Berita Terkini, WartaNews, Berita Indonesia, Viral, Trending" />
      <meta name="description" content="Portal berita terpercaya menyajikan informasi terkini seputar politik, ekonomi, hiburan, teknologi, dan olahraga." />
    </>
  );
};
