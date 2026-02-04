import { motion } from 'motion/react';
import { useLanguage } from '@/app/contexts/LanguageContext';
import {
  Briefcase,
  GraduationCap,
  Lightbulb,
  FileCheck,
  Plane,
  DollarSign,
  Route,
  Languages,
  ChevronRight,
  X,
  ArrowRight,
} from 'lucide-react';
import { useState } from 'react';

interface Service {
  id: string;
  icon: any;
  title: string;
  description: string;
  color: string;
  gradient: string;
  details: string[];
  benefits: string[];
}

export function ServicesPage() {
  const { t } = useLanguage();
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const services: Service[] = [
    {
      id: 'career',
      icon: Briefcase,
      title: t('services.career.title'),
      description: t('services.career.desc'),
      color: 'bg-blue-500',
      gradient: 'from-blue-500/20 to-cyan-500/20',
      details: [
        'One-on-one counseling sessions',
        'Career aptitude assessment',
        'Industry insights and trends',
        'Professional mentorship',
      ],
      benefits: [
        'Discover your ideal career path',
        'Make informed decisions',
        'Build confidence',
      ],
    },
    {
      id: 'university',
      icon: GraduationCap,
      title: t('services.university.title'),
      description: t('services.university.desc'),
      color: 'bg-purple-500',
      gradient: 'from-purple-500/20 to-pink-500/20',
      details: [
        'University selection guidance',
        'Application strategy planning',
        'Document preparation support',
        'Interview preparation',
      ],
      benefits: [
        'Get into top universities',
        'Increase acceptance rates',
        'Navigate application process easily',
      ],
    },
    {
      id: 'immigration',
      icon: FileCheck,
      title: t('services.immigration.title'),
      description: t('services.immigration.desc'),
      color: 'bg-green-500',
      gradient: 'from-green-500/20 to-emerald-500/20',
      details: [
        'Visa application assistance',
        'Document verification',
        'Embassy interview prep',
        'Immigration law guidance',
      ],
      benefits: [
        'Smooth visa approval',
        'Avoid common mistakes',
        'Expert legal support',
      ],
    },
    {
      id: 'campus',
      icon: Plane,
      title: t('services.campus.title'),
      description: t('services.campus.desc'),
      color: 'bg-orange-500',
      gradient: 'from-orange-500/20 to-red-500/20',
      details: [
        'Organized campus visits',
        'Virtual tours available',
        'Meet university representatives',
        'Explore campus facilities',
      ],
      benefits: [
        'Experience university life',
        'Make informed choices',
        'Network with students',
      ],
    },
    {
      id: 'budgeting',
      icon: DollarSign,
      title: t('services.budgeting.title'),
      description: t('services.budgeting.desc'),
      color: 'bg-yellow-500',
      gradient: 'from-yellow-500/20 to-amber-500/20',
      details: [
        'Scholarship identification',
        'Financial aid applications',
        'Budget planning tools',
        'Grant opportunities',
      ],
      benefits: [
        'Reduce education costs',
        'Find funding sources',
        'Financial peace of mind',
      ],
    },
    {
      id: 'test',
      icon: Lightbulb,
      title: t('services.test.title'),
      description: t('services.test.desc'),
      color: 'bg-indigo-500',
      gradient: 'from-indigo-500/20 to-blue-500/20',
      details: [
        'IELTS, TOEFL, SAT prep',
        'Practice tests and materials',
        'Expert tutoring',
        'Test-taking strategies',
      ],
      benefits: [
        'Achieve high scores',
        'Boost confidence',
        'Improve language skills',
      ],
    },
    {
      id: 'pathway',
      icon: Route,
      title: t('services.pathway.title'),
      description: t('services.pathway.desc'),
      color: 'bg-pink-500',
      gradient: 'from-pink-500/20 to-rose-500/20',
      details: [
        'Pathway program selection',
        'Foundation courses',
        'Transfer assistance',
        'Academic support',
      ],
      benefits: [
        'Smooth academic transition',
        'Build strong foundation',
        'Clear educational roadmap',
      ],
    },
    {
      id: 'language',
      icon: Languages,
      title: t('services.language.title'),
      description: t('services.language.desc'),
      color: 'bg-teal-500',
      gradient: 'from-teal-500/20 to-cyan-500/20',
      details: [
        'Language proficiency courses',
        'Native speaker instruction',
        'Conversation practice',
        'Cultural immersion',
      ],
      benefits: [
        'Master new languages',
        'Cultural understanding',
        'Better communication',
      ],
    },
  ];

  const selectedServiceData = services.find((s) => s.id === selectedService);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-24">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-[#1e3a3a] to-[#2c5555] text-white relative overflow-hidden">
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 bg-white/10 rounded-full"
              animate={{
                y: [0, -100, 0],
                x: [0, Math.random() * 50 - 25, 0],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: Math.random() * 5 + 3,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            {t('services.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto"
          >
            {t('services.subtitle')}
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#2c3e3e] mb-4">
              Click Any Service to Learn More
            </h2>
            <p className="text-xl text-gray-600">
              Explore our comprehensive range of educational consulting services
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isHovered = hoveredCard === service.id;
              
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  onHoverStart={() => setHoveredCard(service.id)}
                  onHoverEnd={() => setHoveredCard(null)}
                  onClick={() => setSelectedService(service.id)}
                  className="relative cursor-pointer group"
                >
                  {/* Glow effect on hover */}
                  <motion.div
                    className={`absolute inset-0 ${service.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300`}
                  />

                  <motion.div
                    className={`relative h-full p-8 rounded-2xl bg-gradient-to-br ${service.gradient} border-2 ${
                      isHovered ? 'border-[#5eccc3]' : 'border-gray-200'
                    } shadow-lg hover:shadow-2xl transition-all duration-300 backdrop-blur-sm`}
                  >
                    {/* Click indicator */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={isHovered ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                      className="absolute top-4 right-4 w-10 h-10 bg-[#5eccc3] rounded-full flex items-center justify-center"
                    >
                      <ChevronRight className="w-6 h-6 text-white" />
                    </motion.div>

                    <motion.div
                      className="relative z-10"
                      animate={isHovered ? { x: 5 } : { x: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.div
                        whileHover={{ rotate: 360, scale: 1.2 }}
                        transition={{ duration: 0.6 }}
                        className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}
                      >
                        <Icon className="w-8 h-8 text-white" strokeWidth={2} />
                      </motion.div>

                      <h3 className="text-2xl font-bold text-[#2c3e3e] mb-3 group-hover:text-[#1e3a3a] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-gray-700 leading-relaxed mb-4">
                        {service.description}
                      </p>

                      {/* Click to learn more text */}
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={isHovered ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                        className="flex items-center gap-2 text-[#5eccc3] font-semibold"
                      >
                        <span>Click to explore</span>
                        <ArrowRight className="w-5 h-5" />
                      </motion.div>
                    </motion.div>

                    {/* Animated corner accent */}
                    <motion.div
                      className="absolute bottom-0 right-0 w-20 h-20 opacity-10"
                      animate={isHovered ? { scale: 1.2, rotate: 45 } : { scale: 1, rotate: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Icon className="w-full h-full text-gray-900" strokeWidth={1} />
                    </motion.div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service Detail Modal */}
      {selectedService && selectedServiceData && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedService(null)}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            <div className="relative">
              {/* Header */}
              <div className={`${selectedServiceData.color} p-8 text-white relative overflow-hidden`}>
                <motion.button
                  onClick={() => setSelectedService(null)}
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute top-6 right-6 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  <X className="w-6 h-6" />
                </motion.button>

                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                >
                  <selectedServiceData.icon className="w-20 h-20 mb-4" strokeWidth={1.5} />
                </motion.div>

                <motion.h2
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-4xl font-bold mb-2"
                >
                  {selectedServiceData.title}
                </motion.h2>
                <motion.p
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-xl text-white/90"
                >
                  {selectedServiceData.description}
                </motion.p>
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  {/* What's Included */}
                  <motion.div
                    initial={{ x: -30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    <h3 className="text-2xl font-bold text-[#2c3e3e] mb-4 flex items-center gap-2">
                      <ChevronRight className="w-6 h-6 text-[#5eccc3]" />
                      What's Included
                    </h3>
                    <ul className="space-y-3">
                      {selectedServiceData.details.map((detail, index) => (
                        <motion.li
                          key={index}
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 0.6 + index * 0.1 }}
                          className="flex items-start gap-3"
                        >
                          <div className="w-6 h-6 bg-[#5eccc3] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <ChevronRight className="w-4 h-4 text-white" />
                          </div>
                          <span className="text-gray-700">{detail}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>

                  {/* Benefits */}
                  <motion.div
                    initial={{ x: 30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    <h3 className="text-2xl font-bold text-[#2c3e3e] mb-4 flex items-center gap-2">
                      <ChevronRight className="w-6 h-6 text-[#5eccc3]" />
                      Key Benefits
                    </h3>
                    <ul className="space-y-3">
                      {selectedServiceData.benefits.map((benefit, index) => (
                        <motion.li
                          key={index}
                          initial={{ x: 20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 0.6 + index * 0.1 }}
                          className="flex items-start gap-3"
                        >
                          <div className="w-6 h-6 bg-[#5eccc3] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <motion.div
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                            >
                              ✓
                            </motion.div>
                          </div>
                          <span className="text-gray-700">{benefit}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </div>

                {/* CTA Button */}
                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="text-center pt-6 border-t border-gray-200"
                >
                  <a href="/contact">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`${selectedServiceData.color} text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-shadow inline-flex items-center gap-3`}
                    >
                      Get Started with This Service
                      <ArrowRight className="w-5 h-5" />
                    </motion.button>
                  </a>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Bottom CTA */}
      <section className="py-20 bg-gradient-to-r from-[#5eccc3] to-[#4db8af] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Ready to Begin Your Journey?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl mb-8"
          >
            Contact us today to discuss how we can help you achieve your educational goals
          </motion.p>
          <motion.a
            href="/contact"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-[#1e3a3a] px-10 py-5 rounded-full font-bold text-xl shadow-2xl hover:bg-gray-100 transition-colors inline-flex items-center gap-3"
            >
              Contact Us Now
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </motion.a>
        </div>
      </section>
    </div>
  );
}
