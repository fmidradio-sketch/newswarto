import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { db, collection, getDocs, query, where, orderBy } from '../lib/firebase';
import { mockNews } from '@/src/data/mockNews';
import { NewsCard } from '@/src/components/NewsCard';
import { Sidebar } from '@/src/components/Sidebar';
import { SEOBreadcrumbs } from '@/src/components/SEOBreadcrumbs';
import { NewsPost } from '../types';

export const CategoryPage: React.FC = () => {
  const { categoryName } = useParams<{ categoryName: string }>();
  const [posts, setPosts] = useState<NewsPost[]>([]);
  const [loading, setLoading] = useState(true);

  const displayCategory = categoryName ? categoryName.charAt(0).toUpperCase() + categoryName.slice(1) : '';

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const q = query(
          collection(db, 'posts'), 
          where('category', '==', displayCategory),
          where('status', '==', 'published'),
          orderBy('createdAt', 'desc')
        );
        const querySnapshot = await getDocs(q);
        const fetchedPosts = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as NewsPost[];
        
        if (fetchedPosts.length > 0) {
          setPosts(fetchedPosts);
        } else {
          setPosts(mockNews.filter(p => p.category.toLowerCase() === categoryName?.toLowerCase()));
        }
      } catch (err) {
        console.error("Error fetching category posts:", err);
        setPosts(mockNews.filter(p => p.category.toLowerCase() === categoryName?.toLowerCase()));
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [categoryName, displayCategory]);

  return (
    <div className="container mx-auto px-4 py-8">
      <SEOBreadcrumbs items={[{ label: displayCategory }]} />
      
      <div className="mb-12">
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">
          {displayCategory}
        </h1>
        <p className="text-gray-500 max-w-2xl text-lg">
          Menampilkan berita terbaru dan terpopuler dari kategori {displayCategory}.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          {loading ? (
            <div className="text-center py-20 font-bold uppercase tracking-widest text-gray-400">Loading...</div>
          ) : posts.length > 0 ? (
            <div className="space-y-2">
              {posts.map((post) => (
                <NewsCard key={post.id} post={post} variant="horizontal" />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center bg-gray-50 rounded-xl border border-dashed border-gray-200">
              <p className="text-gray-400 font-bold uppercase tracking-widest">Belum ada berita di kategori ini.</p>
            </div>
          )}
        </div>
        <Sidebar />
      </div>
    </div>
  );
};
