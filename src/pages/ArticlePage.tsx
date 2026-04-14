import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { db, collection, getDocs, query, where, limit } from '../lib/firebase';
import { mockNews } from '@/src/data/mockNews';
import { Sidebar } from '@/src/components/Sidebar';
import { AdBanner } from '@/src/components/AdBanner';
import { SEOBreadcrumbs } from '@/src/components/SEOBreadcrumbs';
import { SocialShare } from '@/src/components/SocialShare';
import { NewsCard } from '@/src/components/NewsCard';
import { Badge } from '@/components/ui/badge';
import { Calendar, User, Tag } from 'lucide-react';
import { NewsPost } from '../types';

export const ArticlePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<NewsPost | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<NewsPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      try {
        const q = query(collection(db, 'posts'), where('slug', '==', slug), limit(1));
        const querySnapshot = await getDocs(q);
        
        if (!querySnapshot.empty) {
          const postData = { id: querySnapshot.docs[0].id, ...querySnapshot.docs[0].data() } as NewsPost;
          setPost(postData);
          
          // Fetch related
          const rq = query(
            collection(db, 'posts'), 
            where('category', '==', postData.category),
            limit(4)
          );
          const rSnapshot = await getDocs(rq);
          setRelatedPosts(rSnapshot.docs
            .map(doc => ({ id: doc.id, ...doc.data() } as NewsPost))
            .filter(p => p.id !== postData.id)
            .slice(0, 3)
          );
        } else {
          const mockPost = mockNews.find(p => p.slug === slug);
          if (mockPost) {
            setPost(mockPost);
            setRelatedPosts(mockNews.filter(p => p.id !== mockPost.id && p.category === mockPost.category).slice(0, 3));
          }
        }
      } catch (err) {
        console.error("Error fetching article:", err);
        const mockPost = mockNews.find(p => p.slug === slug);
        if (mockPost) setPost(mockPost);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [slug]);

  if (loading) return <div className="container mx-auto px-4 py-20 text-center font-bold uppercase tracking-widest text-gray-400">Loading Article...</div>;

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl font-black mb-4">404 - Berita Tidak Ditemukan</h1>
        <Link to="/" className="text-red-600 font-bold hover:underline">Kembali ke Beranda</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <SEOBreadcrumbs items={[
        { label: post.category, href: `/category/${post.category.toLowerCase()}` },
        { label: post.title }
      ]} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <article className="lg:col-span-2">
          <header className="mb-8">
            <Badge className="mb-4 bg-red-600 hover:bg-red-700 text-white border-none font-bold uppercase tracking-widest px-3 py-1">
              {post.category}
            </Badge>
            <h1 className="text-3xl md:text-5xl font-black leading-tight tracking-tighter mb-6">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-6">
              <span className="flex items-center gap-2 text-gray-900"><User className="h-4 w-4 text-red-600" /> {post.author}</span>
              <span className="flex items-center gap-2"><Calendar className="h-4 w-4" /> {post.date}</span>
            </div>
          </header>

          {/* Featured Image or Video */}
          {post.videoUrl ? (
            <div className="aspect-video overflow-hidden rounded-xl bg-gray-900 mb-8">
              <iframe 
                src={post.videoUrl.includes('youtube.com/watch') 
                  ? post.videoUrl.replace('watch?v=', 'embed/') 
                  : post.videoUrl.includes('youtu.be/') 
                    ? post.videoUrl.replace('youtu.be/', 'youtube.com/embed/') 
                    : post.videoUrl
                }
                title={post.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          ) : (
            <div className="aspect-[16/9] overflow-hidden rounded-xl bg-gray-100 mb-8">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
          )}

          <SocialShare title={post.title} url={window.location.href} />
          <AdBanner type="in-article" />

          <div 
            className="prose prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tighter prose-p:leading-relaxed prose-p:text-gray-700 prose-a:text-red-600"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <AdBanner type="in-article" />

          <div className="flex flex-wrap gap-2 mt-12 mb-8">
            <span className="text-xs font-black uppercase tracking-widest text-gray-400 flex items-center gap-2 mr-2">
              <Tag className="h-4 w-4" /> Tags:
            </span>
            {post.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="bg-gray-100 hover:bg-gray-200 text-gray-600 border-none font-bold text-[10px] uppercase tracking-widest">
                #{tag}
              </Badge>
            ))}
          </div>

          <section className="pt-12 border-t border-gray-100">
            <h3 className="text-xl font-black uppercase tracking-tighter mb-8 flex items-center gap-2">
              <span className="w-1.5 h-8 bg-red-600 inline-block"></span>
              Berita Terkait
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedPosts.map((p) => (
                <NewsCard key={p.id} post={p} />
              ))}
            </div>
          </section>
        </article>

        <Sidebar />
      </div>
    </div>
  );
};
