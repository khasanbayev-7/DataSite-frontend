import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { newsAPI } from '../utils/api';
import { Calendar, Loader2, TrendingUp } from 'lucide-react';

interface NewsItem {
  id: number;
  title: string;
  content: string;
  date: string;
  category?: string;
  image?: string;
}

const News = () => {
  const { t } = useTranslation();
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await newsAPI.getNews();
        setNews(response.data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching news:', err);
        setNews([
          {
            id: 1,
            title: 'New Automation Line Installed',
            content: 'We have successfully installed a state-of-the-art automated production line that increases our manufacturing capacity by 40%.',
            date: '2025-10-15',
            category: 'Technology',
            image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600',
          },
          {
            id: 2,
            title: 'International Exhibition Participation',
            content: 'Our company participated in the Industrial Manufacturing Expo 2025 in Dubai, showcasing our latest innovations to a global audience.',
            date: '2025-10-10',
            category: 'Events',
            image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600',
          },
          {
            id: 3,
            title: 'Sustainability Initiative Launch',
            content: 'Launching our green manufacturing initiative to reduce carbon emissions by 50% over the next 3 years through renewable energy integration.',
            date: '2025-10-05',
            category: 'Sustainability',
            image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600',
          },
          {
            id: 4,
            title: 'New Quality Certification Achieved',
            content: 'Proud to announce we have achieved ISO 9001:2025 certification, reinforcing our commitment to quality excellence.',
            date: '2025-09-28',
            category: 'Achievement',
            image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600',
          },
          {
            id: 5,
            title: 'Strategic Partnership Announcement',
            content: 'Formed strategic partnership with leading European technology provider to enhance our R&D capabilities.',
            date: '2025-09-20',
            category: 'Partnership',
            image: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=600',
          },
        ]);
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <Loader2 className="w-12 h-12 text-cyan-400 animate-spin" />
      </div>
    );
  }

  if (error && news.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
        <div className="text-center">
          <p className="text-xl text-red-400">{t('common.error')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="relative h-64 flex items-center justify-center bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-950" />
        <motion.h1
          className="relative text-4xl md:text-6xl font-bold text-white z-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {t('news.title')}
        </motion.h1>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-16">
        <motion.div
          className="relative"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.2 },
            },
          }}
        >
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-blue-500 to-cyan-500 hidden md:block" />

          {news.map((item, index) => (
            <motion.div
              key={item.id}
              className="relative mb-12 md:pl-20"
              variants={{
                hidden: { opacity: 0, x: -30 },
                visible: { opacity: 1, x: 0 },
              }}
            >
              <div className="absolute left-6 w-5 h-5 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-full border-4 border-slate-950 hidden md:block" />

              <motion.div
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 hover:border-cyan-500/50 transition-all duration-300"
                whileHover={{ x: 10, scale: 1.02 }}
              >
                <div className="grid md:grid-cols-5 gap-6">
                  <div className="md:col-span-2 aspect-[4/3] md:aspect-auto overflow-hidden">
                    <img
                      src={item.image || 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600'}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  <div className="md:col-span-3 p-6 md:py-8">
                    <div className="flex items-center gap-3 mb-3">
                      {item.category && (
                        <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 text-sm rounded-full border border-cyan-500/30">
                          {item.category}
                        </span>
                      )}
                      <div className="flex items-center gap-2 text-gray-400 text-sm">
                        <Calendar size={16} />
                        <time dateTime={item.date}>
                          {new Date(item.date).toLocaleDateString(undefined, {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </time>
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-gray-300 leading-relaxed mb-4">{item.content}</p>

                    <button className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-medium transition-colors group">
                      {t('news.readMore')}
                      <TrendingUp
                        size={18}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </button>
                  </div>
                </div>

                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default News;
