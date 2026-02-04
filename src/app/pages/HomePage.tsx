import { motion, useScroll, useTransform } from "motion/react";
import { useLanguage } from "@/app/contexts/LanguageContext";
import {
  Sparkles,
  Users,
  Lightbulb,
  Target,
  TrendingUp,
  Globe2,
  Map,
  Award,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  Star,
  ArrowRight,
  Phone,
} from "lucide-react";
import { useRef, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { Link } from "react-router-dom";

function NextArrow(props: any) {
  const { onClick } = props;
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 md:w-16 md:h-16 bg-white/90 rounded-full flex items-center justify-center shadow-2xl hover:bg-white transition-colors"
    >
      <ChevronRight className="w-6 h-6 md:w-8 md:h-8 text-[#1e3a3a]" />
    </motion.button>
  );
}

function PrevArrow(props: any) {
  const { onClick } = props;
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 md:w-16 md:h-16 bg-white/90 rounded-full flex items-center justify-center shadow-2xl hover:bg-white transition-colors"
    >
      <ChevronLeft className="w-6 h-6 md:w-8 md:h-8 text-[#1e3a3a]" />
    </motion.button>
  );
}

export function HomePage() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const heroOpacity = useTransform(
    scrollYProgress,
    [0, 0.5],
    [1, 0],
  );

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    fade: true,
    pauseOnHover: true,
    beforeChange: (current: number, next: number) =>
      setCurrentSlide(next),
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    appendDots: (dots: any) => (
      <div style={{ bottom: "30px" }}>
        <ul style={{ margin: "0px" }}> {dots} </ul>
      </div>
    ),
    customPaging: () => (
      <div className="w-3 h-3 bg-white/50 rounded-full hover:bg-white transition-all" />
    ),
  };

  const slides = [
    {
      image:
        "https://images.unsplash.com/photo-1594027554094-99c00129af63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwdW5pdmVyc2l0eXxlbnwxfHx8fDE3NzAwMzYwNjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: t("hero.title"),
      subtitle: t("hero.tagline"),
      badge: t("hero.subtitle"),
    },
    {
      image:
        "https://images.unsplash.com/photo-1651421479704-470a78eef530?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnRlcm5hdGlvbmFsJTIwc3R1ZGVudHMlMjBkaXZlcnNlfGVufDF8fHx8MTc3MDEyMTUxNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Global Education Excellence",
      subtitle:
        "Connecting Students with World-Class Universities",
      badge: "International Programs",
    },
    {
      image:
        "https://images.unsplash.com/photo-1768767099805-4b07e76094d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFkdWF0aW9uJTIwY2VsZWJyYXRpb24lMjBzdWNjZXNzfGVufDF8fHx8MTc3MDEyMTUxNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Your Success is Our Mission",
      subtitle:
        "Celebrating Every Achievement on Your Educational Journey",
      badge: "Success Stories",
    },
    {
      image:
        "https://images.unsplash.com/photo-1698047681452-08eba22d0c64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJlZXIlMjBjb3Vuc2VsaW5nJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc3MDExODYzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Expert Guidance Every Step",
      subtitle:
        "Professional Counseling for Your Future Career Path",
      badge: "Expert Counselors",
    },
  ];

  const visionCards = [
    {
      icon: Sparkles,
      title: t("vision.aspire.title"),
      description: t("vision.aspire.desc"),
      color: "from-purple-500/20 to-pink-500/20",
      iconColor: "text-purple-400",
    },
    {
      icon: Users,
      title: t("vision.partner.title"),
      description: t("vision.partner.desc"),
      color: "from-blue-500/20 to-cyan-500/20",
      iconColor: "text-blue-400",
    },
    {
      icon: Lightbulb,
      title: t("vision.foster.title"),
      description: t("vision.foster.desc"),
      color: "from-yellow-500/20 to-orange-500/20",
      iconColor: "text-yellow-400",
    },
  ];

  const missionItems = [
    {
      number: "01",
      icon: Target,
      title: t("mission.budgeting.title"),
      description: t("mission.budgeting.desc"),
    },
    {
      number: "02",
      icon: TrendingUp,
      title: t("mission.career.title"),
      description: t("mission.career.desc"),
    },
    {
      number: "03",
      icon: Globe2,
      title: t("mission.expanding.title"),
      description: t("mission.expanding.desc"),
    },
    {
      number: "04",
      icon: Map,
      title: t("mission.path.title"),
      description: t("mission.path.desc"),
    },
    {
      number: "05",
      icon: Award,
      title: t("mission.confidence.title"),
      description: t("mission.confidence.desc"),
    },
  ];

  const statistics = [
    { number: "500+", label: "Students Guided", icon: Users },
    { number: "16+", label: "Countries", icon: Globe2 },
    {
      number: "100+",
      label: "Partner Universities",
      icon: Award,
    },
    { number: "98%", label: "Success Rate", icon: TrendingUp },
  ];

  const testimonials = [
    {
      name: "Yuki Tanaka",
      country: "Japan",
      university: "Harvard University",
      text: "Hanamichi helped me achieve my dream of studying at Harvard. Their guidance was invaluable!",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1716337563114-365568c4db60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHN0dWRlbnQlMjBzdWNjZXNzJTIwY2VsZWJyYXRpb258ZW58MXx8fHwxNzcwMTAyNjYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Kenji Yamamoto",
      country: "Japan",
      university: "Stanford University",
      text: "Professional, caring, and extremely knowledgeable. They made the application process so smooth.",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1752118464988-2914fb27d0f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMG1lbnRvciUyMHRlYWNoZXJ8ZW58MXx8fHwxNzcwMTcxNDA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Akira Suzuki",
      country: "Japan",
      university: "MIT",
      text: "Thanks to Hanamichi, I am now studying at my dream university. Highly recommended!",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1739298061707-cefee19941b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtd29yayUyMGNvbGxhYm9yYXRpb24lMjBvZmZpY2V8ZW58MXx8fHwxNzcwMDg2Mzk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  const benefits = [
    "Personalized counseling sessions",
    "University application assistance",
    "Visa and immigration support",
    "Scholarship guidance",
    "Pre-departure orientation",
    "Language proficiency support",
  ];

  return (
    <div ref={containerRef} className="min-h-screen">
      {/* Hero Slider Section */}
      <motion.section
        style={{ opacity: heroOpacity }}
        className="relative min-h-screen hero-section"
      >
        <div className="relative">
          <Slider {...sliderSettings} className="hero-slider">
            {slides.map((slide, index) => (
              <div key={index} className="relative">
                <div className="relative h-screen">
                  <ImageWithFallback
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#1e3a3a]/90 via-[#1e3a3a]/70 to-transparent z-10" />

                  {/* Content */}
                  <div className="absolute inset-0 flex items-center z-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                      <motion.div
                        key={`slide-${index}-${currentSlide}`}
                        className="max-w-3xl"
                      >
                        {/* Badge */}
                        <motion.div
                          initial={{ scale: 0, opacity: 0 }}
                          animate={
                            currentSlide === index
                              ? { scale: 1, opacity: 1 }
                              : { scale: 0, opacity: 0 }
                          }
                          transition={{
                            delay: 0.2,
                            duration: 0.5,
                            type: "spring",
                            stiffness: 200,
                          }}
                          className="inline-block mb-6 px-6 py-3 bg-[#5eccc3] rounded-full shadow-lg"
                        >
                          <span className="text-white font-bold text-lg">
                            {slide.badge}
                          </span>
                        </motion.div>

                        {/* Title */}
                        <motion.h1
                          initial={{ x: -100, opacity: 0 }}
                          animate={
                            currentSlide === index
                              ? { x: 0, opacity: 1 }
                              : { x: -100, opacity: 0 }
                          }
                          transition={{
                            delay: 0.4,
                            duration: 0.8,
                          }}
                          className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight"
                        >
                          {slide.title
                            .split(" ")
                            .map((word, i) => (
                              <motion.span
                                key={i}
                                initial={{ y: 50, opacity: 0 }}
                                animate={
                                  currentSlide === index
                                    ? { y: 0, opacity: 1 }
                                    : { y: 50, opacity: 0 }
                                }
                                transition={{
                                  delay: 0.5 + i * 0.1,
                                  duration: 0.5,
                                }}
                                className="inline-block mr-3"
                              >
                                {word}
                              </motion.span>
                            ))}
                        </motion.h1>

                        {/* Subtitle */}
                        <motion.p
                          initial={{ x: -100, opacity: 0 }}
                          animate={
                            currentSlide === index
                              ? { x: 0, opacity: 1 }
                              : { x: -100, opacity: 0 }
                          }
                          transition={{
                            delay: 0.9,
                            duration: 0.8,
                          }}
                          className="text-xl md:text-3xl text-gray-200 mb-10 leading-relaxed"
                        >
                          {slide.subtitle}
                        </motion.p>

                        {/* Button */}
                        <motion.div
                          initial={{ y: 50, opacity: 0 }}
                          animate={
                            currentSlide === index
                              ? { y: 0, opacity: 1 }
                              : { y: 50, opacity: 0 }
                          }
                          transition={{
                            delay: 1.2,
                            duration: 0.6,
                          }}
                        >
                          <Link to="/services">
                            <motion.button
                              whileHover={{
                                scale: 1.05,
                                boxShadow:
                                  "0 20px 60px rgba(94, 204, 195, 0.4)",
                              }}
                              whileTap={{ scale: 0.95 }}
                              className="inline-flex items-center gap-3 px-10 py-5 bg-[#5eccc3] text-white rounded-full font-bold text-xl shadow-2xl hover:bg-[#4db8af] transition-colors group"
                            >
                              Explore Our Services
                              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                            </motion.button>
                          </Link>
                        </motion.div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </motion.section>

      {/* Statistics Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#5eccc3]/5 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {statistics.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.1,
                    duration: 0.5,
                  }}
                  whileHover={{ y: -10, scale: 1.05 }}
                  className="text-center"
                >
                  <motion.div
                    className="inline-block mb-4"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon
                      className="w-12 h-12 text-[#5eccc3]"
                      strokeWidth={1.5}
                    />
                  </motion.div>
                  <h3 className="text-4xl md:text-5xl font-bold text-[#1e3a3a] mb-2">
                    {stat.number}
                  </h3>
                  <p className="text-gray-600 font-medium">
                    {stat.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-center text-[#2c3e3e] mb-16"
          >
            {t("vision.title")}
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {visionCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.2,
                    duration: 0.6,
                  }}
                  whileHover={{ y: -15, scale: 1.03 }}
                  className="relative group"
                >
                  <motion.div
                    className={`h-full p-8 rounded-3xl bg-gradient-to-br ${card.color} backdrop-blur-sm border border-gray-200/50 shadow-xl overflow-hidden hover:shadow-2xl transition-shadow`}
                  >
                    <motion.div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="relative z-10">
                      <motion.div
                        whileHover={{ rotate: 360, scale: 1.2 }}
                        transition={{ duration: 0.6 }}
                        className={`w-16 h-16 ${card.iconColor} mb-6 inline-block`}
                      >
                        <Icon
                          className="w-full h-full"
                          strokeWidth={1.5}
                        />
                      </motion.div>

                      <h3 className="text-2xl font-bold text-[#2c3e3e] mb-4">
                        {card.title}
                      </h3>
                      <p className="text-gray-700 leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-5xl font-bold text-[#2c3e3e] mb-6">
                Why Choose Hanamichi?
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                We provide comprehensive educational consulting
                services tailored to your unique goals and
                aspirations.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: index * 0.1,
                      duration: 0.5,
                    }}
                    className="flex items-center gap-4"
                  >
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <CheckCircle className="w-7 h-7 text-[#5eccc3]" />
                    </motion.div>
                    <span className="text-lg text-gray-700">
                      {benefit}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758413350815-7b06dbbfb9a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBlZHVjYXRpb24lMjBjbGFzc3Jvb218ZW58MXx8fHwxNzcwMTIxNTE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Educational Excellence"
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a3a]/60 to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission Strategy Section */}
      <section className="py-24 bg-gradient-to-br from-[#1e3a3a] to-[#2c5555] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-64 h-64 border border-white/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.1, 0.3],
              }}
              transition={{
                duration: Math.random() * 5 + 5,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-6">
              {t("mission.title")}
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto">
              {t("mission.subtitle")}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {missionItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.1,
                    duration: 0.5,
                  }}
                  whileHover={{ scale: 1.05, rotate: 1 }}
                  className="relative group"
                >
                  <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 hover:bg-white/15 hover:border-[#5eccc3]/50 transition-all duration-300">
                    <div className="flex items-start gap-4 mb-4">
                      <span className="text-6xl font-bold text-[#5eccc3]/40">
                        {item.number}
                      </span>
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                      >
                        <Icon
                          className="w-10 h-10 text-[#5eccc3]"
                          strokeWidth={1.5}
                        />
                      </motion.div>
                    </div>
                    <h3 className="text-2xl font-bold mb-3">
                      {item.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-center text-[#2c3e3e] mb-16"
          >
            Student Success Stories
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.2,
                  duration: 0.6,
                }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map(
                    (_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-yellow-400 text-yellow-400"
                      />
                    ),
                  )}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden">
                    <ImageWithFallback
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#2c3e3e]">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {testimonial.university}
                    </p>
                    <p className="text-xs text-gray-500">
                      {testimonial.country}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-24 bg-gradient-to-r from-[#5eccc3] to-[#4db8af] text-white relative overflow-hidden">
        <div className="absolute inset-0">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white/20 rounded-full"
              initial={{
                x: Math.random() * 100 + "%",
                y: Math.random() * 100 + "%",
              }}
              animate={{
                y: [null, (Math.random() - 0.5) * 400 + "%"],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: Math.random() * 5 + 3,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            Ready to Start Your Journey?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-2xl mb-10"
          >
            Let us help you achieve your educational dreams
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <Link to="/contact">
              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
                }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-3 px-10 py-5 bg-white text-[#1e3a3a] rounded-full font-bold text-xl shadow-2xl hover:bg-gray-100 transition-colors group"
              >
                <Phone className="w-6 h-6" />
                Contact Us Now
              </motion.button>
            </Link>
            <Link to="/services">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-3 px-10 py-5 bg-[#1e3a3a] text-white rounded-full font-bold text-xl shadow-2xl hover:bg-[#2c4545] transition-colors group"
              >
                Learn More
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}