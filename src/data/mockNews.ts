import { NewsPost } from '../types';

export const mockNews: NewsPost[] = [
  {
    id: '1',
    title: 'Teknologi AI Terbaru Mengubah Cara Kita Bekerja di 2026',
    slug: 'teknologi-ai-terbaru-2026',
    excerpt: 'Kecerdasan buatan kini semakin terintegrasi dalam kehidupan sehari-hari, memberikan efisiensi yang belum pernah ada sebelumnya.',
    content: '<p>Kecerdasan buatan (AI) telah mencapai titik balik yang signifikan di tahun 2026. Tidak lagi hanya sebagai asisten virtual sederhana, AI kini mampu mengelola alur kerja kompleks secara mandiri.</p><p>Banyak perusahaan besar mulai mengadopsi sistem otonom yang dapat mengambil keputusan berdasarkan data real-time. Hal ini memicu perdebatan mengenai masa depan lapangan kerja manusia.</p>',
    category: 'Technology',
    author: 'Budi Santoso',
    date: '2026-04-14',
    image: 'https://picsum.photos/seed/tech/800/450',
    tags: ['AI', 'Future', 'Work']
  },
  {
    id: '2',
    title: 'Timnas Indonesia Melaju ke Final Piala Asia',
    slug: 'timnas-indonesia-final-piala-asia',
    excerpt: 'Kemenangan dramatis atas lawan tangguh membawa Indonesia ke babak final untuk pertama kalinya dalam sejarah.',
    content: '<p>Sejarah tercipta di stadion utama saat Timnas Indonesia berhasil menumbangkan juara bertahan dalam laga semifinal yang penuh ketegangan.</p>',
    category: 'Sports',
    author: 'Andi Wijaya',
    date: '2026-04-13',
    image: 'https://picsum.photos/seed/sports/800/450',
    tags: ['Timnas', 'Football', 'AsiaCup']
  }
];
