export type Category = 'Trending' | 'News' | 'Entertainment' | 'Sports' | 'Technology' | 'Business' | 'Lifestyle';

export interface NewsPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: Category;
  author: string;
  date: string;
  image: string;
  tags: string[];
  videoUrl?: string;
  status?: 'published' | 'draft';
  createdAt?: any;
}

export interface AdPlacement {
  id: string;
  type: 'header' | 'sidebar' | 'in-article';
  label: string;
}
