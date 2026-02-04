import { motion } from 'motion/react';
import { useLanguage } from '@/app/contexts/LanguageContext';
import { Building2, Users, Award, Plane, Quote } from 'lucide-react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

export function AboutPage() {
  const { t } = useLanguage();

  const countries = [
    { name: 'USA', flag: '🇺🇸' },
    { name: 'Canada', flag: '🇨🇦' },
    { name: 'Finland', flag: '🇫🇮' },
    { name: 'The Netherlands', flag: '🇳🇱' },
    { name: 'France', flag: '🇫🇷' },
    { name: 'Italy', flag: '🇮🇹' },
    { name: 'Czech Republic', flag: '🇨🇿' },
    { name: 'Australia', flag: '🇦🇺' },
    { name: 'New Zealand', flag: '🇳🇿' },
    { name: 'Hungary', flag: '🇭🇺' },
    { name: 'Korea', flag: '🇰🇷' },
    { name: 'China', flag: '🇨🇳' },
    { name: 'Spain', flag: '🇪🇸' },
    { name: 'Taiwan', flag: '🇹🇼' },
    { name: 'Malaysia', flag: '🇲🇾' },
    { name: 'Japan', flag: '🇯🇵' },
  ];

  const records = [
    {
      icon: Building2,
      title: t('about.record.partnerships'),
      description: t('about.record.partnerships.desc'),
      color: 'from-blue-500/20 to-cyan-500/20',
      iconColor: 'text-blue-500',
    },
    {
      icon: Users,
      title: t('about.record.collaborations'),
      description: t('about.record.collaborations.desc'),
      color: 'from-purple-500/20 to-pink-500/20',
      iconColor: 'text-purple-500',
    },
    {
      icon: Award,
      title: t('about.record.guidance'),
      description: t('about.record.guidance.desc'),
      color: 'from-green-500/20 to-emerald-500/20',
      iconColor: 'text-green-500',
    },
    {
      icon: Award,
      title: t('about.record.specialized'),
      description: t('about.record.specialized.desc'),
      color: 'from-yellow-500/20 to-orange-500/20',
      iconColor: 'text-yellow-500',
    },
    {
      icon: Plane,
      title: t('about.record.tours'),
      description: t('about.record.tours.desc'),
      color: 'from-indigo-500/20 to-blue-500/20',
      iconColor: 'text-indigo-500',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-24">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#1e3a3a] to-[#2c5555] text-white overflow-hidden">
        <div className="absolute inset-0">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              initial={{
                x: Math.random() * 100 + '%',
                y: Math.random() * 100 + '%',
                scale: 0,
              }}
              animate={{
                scale: [0, 1, 0],
                opacity: [0, 0.3, 0],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            >
              <div className="w-24 h-24 border-2 border-white/30 rounded-full" />
            </motion.div>
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                className="w-20 h-20 mb-6 text-[#5eccc3]"
              >
                <Quote className="w-full h-full" />
              </motion.div>

              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                {t('about.title')}
              </h1>
              
              <div className="space-y-4">
                <p className="text-xl text-gray-300 leading-relaxed">
                  {t('about.message')}
                </p>
                <p className="text-xl text-gray-300 leading-relaxed">
                  {t('about.message2')}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758413350815-7b06dbbfb9a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBlZHVjYXRpb24lMjBjbGFzc3Jvb218ZW58MXx8fHwxNzcwMTIxNTE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Modern Education"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a3a]/60 to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Matriculation Section */}
      <section className="py-20 bg-gradient-to-br from-[#fef9e7] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-[#2c3e3e] mb-4">
              {t('about.matriculation.title')}
            </h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              {t('about.matriculation.subtitle')}
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-6 mb-16">
            {countries.map((country, index) => (
              <motion.div
                key={country.name}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="flex flex-col items-center gap-3 p-4 bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow cursor-pointer"
              >
                <span className="text-5xl">{country.flag}</span>
                <span className="text-sm font-medium text-gray-700 text-center">
                  {country.name}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Success Image */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-5xl mx-auto"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1591219233007-4ac041f8c2be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbiUyMGVkdWNhdGlvbiUyMHN0dWRlbnRzfGVufDF8fHx8MTc3MDEyMTUxN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Student Success"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a3a]/80 via-transparent to-transparent flex items-end p-8">
                <div className="text-white">
                  <h3 className="text-3xl font-bold mb-2">Students Around the World</h3>
                  <p className="text-xl text-gray-200">Building futures in 16+ countries</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Record Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center text-[#2c3e3e] mb-16"
          >
            {t('about.record.title')}
          </motion.h2>

          <div className="space-y-6">
            {records.map((record, index) => {
              const Icon = record.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.02, x: 10 }}
                  className="group cursor-pointer"
                >
                  <div className={`p-6 rounded-2xl bg-gradient-to-br ${record.color} border border-gray-200/50 shadow-lg hover:shadow-2xl transition-all duration-300`}>
                    <div className="flex items-start gap-6">
                      <motion.div
                        whileHover={{ rotate: 360, scale: 1.2 }}
                        transition={{ duration: 0.6 }}
                        className={`w-16 h-16 ${record.iconColor} flex-shrink-0`}
                      >
                        <Icon className="w-full h-full" strokeWidth={1.5} />
                      </motion.div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-[#2c3e3e] mb-3">
                          {record.title}
                        </h3>
                        <p className="text-gray-700 leading-relaxed">
                          {record.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-gradient-to-r from-[#1e3a3a] to-[#2c5555] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Quote className="w-16 h-16 mx-auto mb-6 text-[#5eccc3]" />
            <blockquote className="text-2xl md:text-3xl font-light leading-relaxed italic">
              {t('about.testimonial')}
            </blockquote>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
