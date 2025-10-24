import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { aboutAPI } from '../utils/api';
import { Award, Users, Target, TrendingUp, Loader2 } from 'lucide-react';

interface AboutData {
  history?: string;
  team?: string;
  technologies?: string;
  projects?: string;
  investors?: string;
}

const About = () => {
  const { t } = useTranslation();
  const [data, setData] = useState<AboutData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await aboutAPI.getAbout();
        setData(response.data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching about data:', err);
        setError(true);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const sections = [
    {
      icon: Award,
      title: t('about.history'),
      content: data?.history || 'Leading manufacturing company since 1995. Over 25 years of excellence in industrial production and innovation.',
    },
    {
      icon: Users,
      title: t('about.team'),
      content: data?.team || 'Our team consists of 500+ skilled professionals including engineers, technicians, and support staff.',
    },
    {
      icon: Target,
      title: t('about.technologies'),
      content: data?.technologies || 'State-of-the-art manufacturing equipment, automation systems, and quality control technologies.',
    },
    {
      icon: TrendingUp,
      title: t('about.projects'),
      content: data?.projects || 'Currently working on multiple innovative projects including smart factory solutions and sustainable manufacturing.',
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <Loader2 className="w-12 h-12 text-cyan-400 animate-spin" />
      </div>
    );
  }

  if (error) {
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
      <div
        className="relative h-64 md:h-80 flex items-center justify-center bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" />
        <motion.h1
          className="relative text-4xl md:text-6xl font-bold text-white z-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {t('about.title')}
        </motion.h1>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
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
          {sections.map((section, index) => (
            <motion.div
              key={index}
              className="group relative p-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 hover:border-cyan-500/50 transition-all duration-300"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ y: -5 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <section.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{section.title}</h3>
                <p className="text-gray-300 leading-relaxed">{section.content}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {data?.investors && (
          <motion.div
            className="mt-12 p-8 rounded-2xl bg-gradient-to-br from-cyan-900/20 to-blue-900/20 border border-cyan-500/30"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold text-white mb-4">{t('about.investors')}</h3>
            <p className="text-gray-300 leading-relaxed">{data.investors}</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default About;
