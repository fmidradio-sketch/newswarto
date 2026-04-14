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
import { Calendar, User, Tag, Clock, ChevronRight } from 'lucide-react';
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
    window.scrollTo(0, 0);
  }, [slug]);

  if (loading) return (
    <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center gap-4">
      <div className="h-12 w-12 border-4 border-red-100 border-t-red-600 rounded-full animate-spin" />
      <p className="font-black uppercase tracking-widest text-xs text-gray-400">Memuat Artikel...</p>
    </div>
  );

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="h-24 w-24 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-8">
          <Tag className="h-10 w-10 text-red-600" />
        </div>
        <h1 className="text-4xl font-black mb-4 tracking-tighter uppercase">Berita Tidak Ditemukan</h1>
        <p className="text-gray-500 mb-8 font-medium">Maaf, artikel yang Anda cari tidak tersedia atau telah dihapus.</p>
        <Link to="/" className="inline-block bg-gray-900 text-white font-black px-10 py-4 rounded-full uppercase tracking-widest text-xs shadow-xl shadow-gray-900/10 transition-all active:scale-95">
          Kembali ke Beranda
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-10">
        <SEOBreadcrumbs items={[
          { label: post.category, href: `/category/${post.category.toLowerCase()}` },
          { label: post.title }
        ]} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        <article className="lg:col-span-2">
          <header className="mb-12">
            <div className="flex items-center gap-4 mb-8">
              <span className="bg-red-600 text-white text-[10px] font-black uppercase tracking-[0.2em] px-4 py-2 rounded-xl shadow-lg shadow-red-600/20">
                {post.category}
              </span>
              <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                <Clock className="h-3.5 w-3.5 text-red-600" /> {post.date}
              </div>
            </div>
            <h1 className="text-3xl md:text-6xl font-black leading-[1.1] tracking-tighter mb-10 text-gray-950">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-8 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] border-y border-gray-100 py-8">
              <span className="flex items-center gap-3 text-gray-950"><User className="h-4.5 w-4.5 text-red-600" /> Oleh: {post.author}</span>
              <span className="flex items-center gap-3"><Calendar className="h-4.5 w-4.5 text-red-600" /> {post.date}</span>
              <span className="flex items-center gap-3"><Clock className="h-4.5 w-4.5 text-red-600" /> 5 Menit Baca</span>
            </div>
          </header>

          {/* Featured Image or Video */}
          <div className="mb-12 shadow-2xl shadow-gray-200/50 rounded-[2.5rem] overflow-hidden">
            {post.videoUrl ? (
              <div className="aspect-video bg-gray-950">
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
              <div className="aspect-[16/9] bg-gray-50">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            )}
          </div>

          <div className="flex flex-col md:flex-row gap-12">
            <div className="md:w-16 flex-shrink-0">
              <div className="sticky top-32">
                <SocialShare title={post.title} url={window.location.href} variant="vertical" />
              </div>
            </div>
            
            <div className="flex-1">
              <AdBanner type="in-article" className="mb-12" />

              <div 
                className="prose prose-2xl max-w-none prose-headings:font-black prose-headings:tracking-tighter prose-p:leading-[1.8] prose-p:text-gray-800 prose-p:mb-10 prose-a:text-red-600 prose-a:font-black prose-a:no-underline hover:prose-a:underline prose-img:rounded-[2rem] prose-img:shadow-2xl prose-img:my-16"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              <AdBanner type="in-article" className="my-16" />

              <div className="flex flex-wrap gap-3 mt-16 mb-16 p-10 bg-gray-50 rounded-[2.5rem] border border-gray-100">
                <span className="w-full text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 flex items-center gap-3 mb-4">
                  <Tag className="h-4.5 w-4.5 text-red-600" /> Topik Terkait:
                </span>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="bg-white hover:bg-red-600 hover:text-white text-gray-900 border border-gray-100 font-black text-[10px] uppercase tracking-widest px-6 py-3 rounded-2xl transition-all cursor-pointer shadow-sm active:scale-95">
                      #{tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Related News Section */}
              <section className="pt-16 border-t-2 border-gray-950">
                <div className="flex items-center justify-between mb-12">
                  <h3 className="text-3xl font-black uppercase tracking-tighter flex items-center gap-3">
                    <span className="w-2.5 h-10 bg-red-600 inline-block rounded-full"></span> Baca Juga
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  {relatedPosts.map((p) => (
                    <NewsCard key={p.id} post={p} />
                  ))}
                </div>
              </section>
            </div>
          </div>
        </article>

        <aside className="space-y-12">
          <Sidebar />
          <AdBanner type="sidebar" />
        </aside>
      </div>
    </div>
  );
};
