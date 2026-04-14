import React, { useState, useEffect } from 'react';
import { db, collection, getDocs, query, orderBy, limit } from '../lib/firebase';
import { mockNews } from '@/src/data/mockNews';
import { NewsCard } from '@/src/components/NewsCard';
import { Sidebar } from '@/src/components/Sidebar';
import { AdBanner } from '@/src/components/AdBanner';
import { NewsPost } from '../types';

export const Home: React.FC = () => {
  const [posts, setPosts] = useState<NewsPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'), limit(10));
        const querySnapshot = await getDocs(q);
        const fetchedPosts = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as NewsPost[];
        
        if (fetchedPosts.length > 0) {
          setPosts(fetchedPosts);
        } else {
          setPosts(mockNews);
        }
      } catch (err) {
        console.error("Error fetching posts:", err);
        setPosts(mockNews);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <div className="container mx-auto px-4 py-20 text-center font-bold uppercase tracking-widest text-gray-400">Loading News...</div>;

  const heroPost = posts[0];
  const trendingPosts = posts.slice(1, 4);
  const latestPosts = posts.slice(0, 8);

  return (
    <div className="container mx-auto px-4 py-8">
      <AdBanner type="header" className="mb-8" />

      <section className="mb-12">
        <NewsCard post={heroPost} variant="hero" />
      </section>

      <section className="mb-12">
        <h3 className="text-xl font-black uppercase tracking-tighter mb-6 flex items-center gap-2">
          <span className="w-1.5 h-8 bg-red-600 inline-block"></span>
          Trending Now
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {trendingPosts.map((post) => (
            <NewsCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <h3 className="text-xl font-black uppercase tracking-tighter mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-red-600 inline-block"></span>
            Latest News
          </h3>
          <div className="space-y-2">
            {latestPosts.map((post) => (
              <NewsCard key={post.id} post={post} variant="horizontal" />
            ))}
          </div>
        </div>
        <Sidebar />
      </div>
    </div>
  );
};
