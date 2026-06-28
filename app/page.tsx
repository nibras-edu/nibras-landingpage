'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';
import { useScrollReveal } from './landing/useScrollReveal';

const marqueeItems = [
  '17.7% فقط من السكان متصلون بالإنترنت',
  '5.59 Mbps متوسط سرعة إنترنت الهاتف',
  '6,000 ريال كلفة بيانات الطالب شهريا',
  '78% - 85% من الزيارات عبر Android',
  'حوالي 82% خارج نطاق الاتصال المباشر',
];

const realityStats = [
  { value: '17.7%', label: 'نسبة انتشار الإنترنت' },
  { value: '5.59', label: 'Mbps متوسط سرعة الموبايل' },
  { value: '6,000', label: 'ريال يمني شهريا لباقة طالب واحد' },
];

const journeySteps = [
  {
    title: 'دخول مبسط وسريع',
    description: 'بوابة دخول آمنة وخفيفة جداً على البيانات، تمنح الطالب وصولاً فورياً لحسابه دون تعقيدات تقنية.',
    image: '/images/login.png',
    badge: 'الخطوة الأولى',
  },
  {
    title: 'مسارات تعليمية منظمة',
    description: 'واجهة ذكية تستعرض المناهج الدراسية والدورات المتاحة بشكل واضح، مما يسهل على الطالب استئناف التعلم.',
    image: '/images/feature_1_new.png',
    badge: 'الخطوة الثانية',
  },
  {
    title: 'تقييم مستمر وتفاعلي',
    description: 'اختبارات قصيرة وممتعة ترافق كل درس، تقيس مدى استيعاب الطالب وتقدم له تغذية راجعة فورية لتعزيز الفهم.',
    image: '/images/feature_2.png',
    badge: 'الخطوة الثالثة',
  },
];

const impactCards = [
  {
    title: 'أثر تعليمي',
    description: 'رفع التحصيل ونسب النجاح للطلاب الذين فقدوا الوصول للتعليم التقليدي.',
    className: 'from-emerald-500/90 to-emerald-600/90',
  },
  {
    title: 'أثر اقتصادي',
    description: 'تخفيف العبء المالي عن الأسر عبر بديل رقمي منخفض التكلفة.',
    className: 'from-blue-500/90 to-blue-600/90',
  },
  {
    title: 'أثر نفسي',
    description: 'إعادة الأمل والاستقرار للطالب من خلال بيئة تعليمية منظمة وآمنة.',
    className: 'from-amber-500/90 to-amber-600/90',
  },
];

const movementPhotos = [
  'https://images.unsplash.com/photo-1469571486292-b53601020f90?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=80',
];

const yemenVisuals = {
  hero: '/images/yemen-hero.jpg',
  reality: 'images/reality-yemen.jpg',
  collageOne: 'images/reading.jpg',
  collageTwo: '/images/writing.jpg',
  collageThree: '/images/teaching.jpg',
};

const heroFallbackImage =
  'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1400&q=80';

export default function LandingPage() {
  const revealRef = useScrollReveal();
  const [heroImageSrc, setHeroImageSrc] = useState(yemenVisuals.hero);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToStory = () => {
    document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div ref={revealRef} className="min-h-screen bg-white overflow-x-hidden">
      <style>{`
        [data-reveal] {
          opacity: 0;
          transform: translateY(40px);
          transition: all 0.7s cubic-bezier(0.0, 0, 0.2, 1);
          will-change: transform, opacity;
        }
        [data-reveal].revealed {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
        .geo-pattern-dark {
          background-image: url("data:image/svg+xml,%3Csvg width='70' height='70' viewBox='0 0 70 70' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M35 5L60 17.5V42.5L35 55L10 42.5V17.5L35 5z' fill='none' stroke='%23ffffff' stroke-width='0.6' opacity='0.08'/%3E%3C/svg%3E");
        }
        .geo-pattern-light {
          background-image: url("data:image/svg+xml,%3Csvg width='70' height='70' viewBox='0 0 70 70' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M35 5L60 17.5V42.5L35 55L10 42.5V17.5L35 5z' fill='none' stroke='%2399151f' stroke-width='0.5' opacity='0.06'/%3E%3C/svg%3E");
        }
        .yemen-map-shell #map {
          width: 100%;
          height: 100%;
          min-height: 340px;
        }
        @keyframes marqueeMove {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .marquee-wrap {
          overflow: hidden;
          white-space: nowrap;
        }
        .marquee-track {
          display: inline-flex;
          min-width: max-content;
          animation: marqueeMove 28s linear infinite;
          will-change: transform;
        }
        @keyframes pulseDot {
          0%, 100% { transform: scale(1); opacity: 0.95; }
          50% { transform: scale(1.3); opacity: 0.45; }
        }
        .map-dot {
          position: absolute;
          width: 14px;
          height: 14px;
          border-radius: 9999px;
          background: #bf8d34;
          box-shadow: 0 0 0 7px rgba(191, 141, 52, 0.18);
          animation: pulseDot 2.4s ease-in-out infinite;
        }
        @keyframes goldPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(191, 141, 52, 0.5); }
          50% { box-shadow: 0 0 24px 8px rgba(191, 141, 52, 0.25); }
        }
        .pulse-gold { animation: goldPulse 2s ease-in-out infinite; }
      `}</style>

      {/* ===== STICKY HEADER ===== */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${isScrolled
            ? 'bg-white/95 backdrop-blur-md border-gray-200 shadow-sm py-2'
            : 'bg-transparent border-transparent py-4 md:py-6'
          }`}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSeFxTNXG0038lkivA6kyLV7Uhz7X0d6kDuxb7Vj3oMnecS6lw/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className={`font-bold px-5 py-2 md:px-6 md:py-2.5 rounded-xl text-sm md:text-base transition-all shadow-md ${isScrolled
                  ? 'bg-[#99151f] text-white hover:bg-[#7f1d1d]'
                  : 'bg-white text-[#99151f] hover:bg-gray-100'
                }`}
            >
              انضم كمتطوع
            </a>

            <div className="flex gap-2 md:gap-3">
              {[
                { platform: 'facebook', url: 'https://www.facebook.com/people/Nibras-E-learning/pfbid02niQ6wAxeC5pAWCGov4tLurb4EPyC6vXuREyDgkkyavFW7QvfjNoQZ6d8ew5pJzzvl/?__tn__=-UC*F' },
                { platform: 'instagram', url: 'https://www.instagram.com/nibras.e.learning' },
                { platform: 'linkedin', url: 'https://www.linkedin.com/company/nibras-e-learning-platform/' },
              ].map(({ platform, url }) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-8 h-8 md:w-9 md:h-9 rounded-full flex items-center justify-center transition-colors ${isScrolled
                      ? 'bg-gray-100 text-gray-600 hover:bg-[#bf8d34] hover:text-white'
                      : 'bg-white/20 text-white hover:bg-white/30'
                    }`}
                  aria-label={platform}
                >
                  {platform === 'linkedin' && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                  )}
                  {platform === 'facebook' && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                  )}
                  {platform === 'instagram' && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
                  )}
                </a>
              ))}
            </div>
          </div>

          <Link href="https://nabras-v1.vercel.app/" className="inline-block">
            <Image
              src="/logos/NABRAS-v2-new.png"
              alt="نبراس"
              width={120}
              height={50}
              className={`h-8 md:h-10 w-auto object-contain transition-all duration-300 ${isScrolled ? 'drop-shadow-sm' : 'brightness-0 invert'
                }`}
            />
          </Link>
        </div>
      </header>

      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-screen overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#4e0c12] via-[#99151f] to-[#7f1d1d]" />
        <div className="absolute inset-0 geo-pattern-dark" />
        <div className="absolute top-10 left-[-8%] h-80 w-80 rounded-full bg-[#bf8d34]/20 blur-[120px]" />
        <div className="absolute bottom-16 right-[-10%] h-96 w-96 rounded-full bg-[#99151f]/35 blur-[130px]" />

        <div className="relative z-10 container mx-auto max-w-[1400px] px-4 md:px-6 pt-24 pb-20 md:pt-24 md:pb-24 lg:pt-20 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] items-center gap-10 lg:gap-14 min-h-[75vh]">
            <div data-reveal className="order-2 lg:order-1 text-center lg:text-right">


              <div className="mb-6 flex justify-center lg:justify-start">
                <Image
                  src="/logos/NABRAS-v2-new.png"
                  alt="نبراس"
                  width={230}
                  height={82}
                  className="h-auto w-[140px] sm:w-[170px] md:w-[190px] lg:w-[220px] object-contain brightness-0 invert"
                  priority
                />
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-[5rem] font-black leading-[1.08] text-white mb-4 sm:mb-6">
                كل طالب.
                <br />
                كل قرية.
                <br />
                <span className="text-[#bf8d34]">كل قصة تستحق التعلم.</span>
              </h1>

              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-8 sm:mb-10">
                نبراس ليست منصة عابرة، بل نواة نظام تعليمي رقمي يُعيد الحق في التعلم لكل طالب يمني رغم الحرب وضعف البنية التحتية.
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-10">
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSeFxTNXG0038lkivA6kyLV7Uhz7X0d6kDuxb7Vj3oMnecS6lw/viewform"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-[#99151f] font-bold px-8 py-4 rounded-xl text-lg hover:bg-gray-100 transition-all shadow-xl hover:scale-105 inline-block text-center"
                >
                  انضم كمتطوع
                </a>
                <button
                  onClick={scrollToStory}
                  className="border-2 border-[#bf8d34] text-[#bf8d34] font-bold px-8 py-4 rounded-xl text-lg hover:bg-[#bf8d34]/10 transition-all"
                >
                  تعرّف على القصة
                </button>
              </div>
            </div>

            <div data-reveal data-delay="180" className="order-1 lg:order-2">
              <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
                <img
                  src={heroImageSrc}
                  alt="طلاب يتعلمون"
                  className="w-full h-[360px] sm:h-[420px] md:h-[520px] lg:h-[560px] object-cover"
                  loading="eager"
                  onError={() => {
                    if (heroImageSrc !== heroFallbackImage) setHeroImageSrc(heroFallbackImage);
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#45080d]/60 via-[#99151f]/35 to-transparent" />
                <div className="absolute bottom-6 right-6 left-6 rounded-xl bg-black/35 backdrop-blur-sm border border-white/15 p-4 text-white">
                  <p className="text-sm md:text-base leading-relaxed">
                    في كل بيت يمني قصة طالب يحاول أن يتعلم رغم الصعوبات... نبراس صممت خصيصا له.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <div
          onClick={scrollToStory}
          className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center opacity-80 hover:opacity-100 transition-opacity cursor-pointer z-20 group"
        >
          <span className="text-white/90 text-xs md:text-sm mb-2 font-medium tracking-wide group-hover:-translate-y-1 transition-transform">مرّر لاكتشاف القصة</span>
          <div className="w-6 h-10 md:w-7 md:h-11 rounded-full border-2 border-white/30 flex justify-center p-1">
            <div className="w-1 h-2 md:w-1.5 md:h-2.5 bg-[#bf8d34] rounded-full animate-bounce mt-1" />
          </div>
        </div>
      </section>

      {/* ===== PARTNERS SECTION ===== */}
      <section className="py-16 md:py-20 bg-[#f7f3ed] border-y border-[#99151f]/10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-center gap-10 md:gap-16" data-reveal>
            <div className="text-center lg:text-right shrink-0">
              <h3 className="text-3xl md:text-5xl font-black text-[#99151f]">بالتعاون مع</h3>
              <p className="text-gray-600 mt-3 text-xl md:text-2xl font-bold">اتحادات الطلاب اليمنيين</p>
            </div>

            <div className="w-px h-24 hidden lg:block bg-[#99151f]/20"></div>

            <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20">
              <Image src="/images/yemeni-germany.png" alt="اتحاد الطلاب اليمنيين في ألمانيا" width={220} height={220} className="h-28 md:h-36 w-auto object-contain hover:scale-110 transition-transform duration-500 drop-shadow-md" />
              <Image src="/images/yemeni-turkey.png" alt="اتحاد الطلاب اليمنيين في تركيا" width={220} height={220} className="h-28 md:h-36 w-auto object-contain hover:scale-110 transition-transform duration-500 drop-shadow-md" />
              <Image src="/images/yemeni-iraq.png" alt="اتحاد الطلاب اليمنيين في العراق" width={220} height={220} className="h-28 md:h-36 w-auto object-contain hover:scale-110 transition-transform duration-500 drop-shadow-md" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== MARQUEE STATS ===== */}
      <section className="bg-[#f7f3ed] border-y border-[#99151f]/10 py-5">
        <div className="marquee-wrap" dir="ltr">
          <div className="marquee-track">
            {[...marqueeItems, ...marqueeItems].map((item, idx) => (
              <div key={`${item}-${idx}`} className="inline-flex items-center px-7 md:px-10 text-[#1f1f1f]">
                <span className="text-base md:text-lg font-bold">{item}</span>
                <span className="mx-5 text-[#bf8d34] text-xl">•</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== EPISODE 1 ===== */}
      <section id="story" className="relative py-20 md:py-28 bg-[#f7f3ed] overflow-hidden">
        <div className="absolute inset-0 geo-pattern-light opacity-60" />
        <div className="relative z-10 container mx-auto px-4">
          <div className="mb-14 text-center" data-reveal>
            <p className="text-[#99151f] font-bold tracking-wider mb-3">الفصل الأول • الواقع</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-normal md:leading-snug lg:leading-relaxed max-w-5xl mx-auto">
              ملايين الطلاب في اليمن يعيشون انقطاعا تعليميا حقيقيا... رغم أن التعليم الرقمي أصبح واقعا في العالم.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-stretch">
            <div data-reveal className="flex flex-col justify-center h-full lg:pl-10">
              {realityStats.map((stat, idx) => (
                <div key={stat.label} className={`flex flex-row items-center justify-start gap-8 md:gap-12 pb-8 md:pb-10 ${idx !== realityStats.length - 1 ? 'border-b border-[#99151f]/10 mb-8 md:mb-10' : ''}`}>
                  <div className="text-6xl md:text-[5.5rem] lg:text-[6.5rem] font-black text-[#99151f] font-mono tracking-tighter leading-none shrink-0" >
                    {stat.value}
                  </div>
                  <div className="flex flex-col items-start text-left shrink">
                    <p className="text-gray-900 text-xl md:text-2xl lg:text-3xl font-bold leading-snug">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>

            <div data-reveal data-delay="180" className="rounded-3xl overflow-hidden border border-[#99151f]/20 lg:max-w-lg mx-auto lg:mx-auto flex items-center w-[90%] lg:w-full">
              <img
                src={yemenVisuals.reality}
                alt="واقع التعليم في اليمن"
                className="w-full h-auto aspect-[4/5] object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== EPISODE 2 - MAP ===== */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <Script src="/html5countrymapv4.5/mapdata.js?v=6" strategy="afterInteractive" />
        <Script src="/html5countrymapv4.5/countrymap.js?v=6" strategy="afterInteractive" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#131313] via-[#1f1f1f] to-[#2d2d2d]" />
        <div className="absolute inset-0 geo-pattern-dark opacity-50" />
        <div className="relative z-10 container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div data-reveal className="text-center lg:text-right">
              <p className="text-[#bf8d34] font-bold mb-3 tracking-wider">الفصل الثاني • خريطة الوصول</p>
              <h3 className="text-3xl md:text-5xl lg:text-6xl font-black md:leading-snug lg:leading-relaxed text-white leading-tight mb-6">
                من صنعاء إلى المكلا،
                <br />
                <span className="text-[#bf8d34]">نبراس معك.</span>
              </h3>
              <p className="text-white/80 text-lg md:text-xl leading-relaxed">
                نبني منصة تستطيع الوصول للطالب أينما كان، بمحتوى رسمي وتكنولوجيا مرنة تراعي واقع اليمن.
              </p>
            </div>

            <div data-reveal data-delay="160" className="relative mt-8 lg:mt-0">
              <div className="relative mx-auto w-full max-w-3xl aspect-[16/10] sm:aspect-[4/3] rounded-3xl border border-white/20 bg-white/5 backdrop-blur-sm overflow-hidden yemen-map-shell">
                <div id="map" className="absolute inset-2 sm:inset-3 md:inset-4" />

                <div className="absolute bottom-3 left-3 sm:bottom-6 sm:left-6 rounded-xl border border-white/20 bg-black/35 px-3 py-2 sm:px-4 sm:py-3 text-sm sm:text-base text-white backdrop-blur-sm">
                  +22 محافظة
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== EPISODE 3 ===== */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div data-reveal className="relative min-h-[420px]">
              <div className="absolute top-0 right-0 w-[70%] rounded-2xl overflow-hidden shadow-xl border border-[#99151f]/15">
                <img src={yemenVisuals.collageOne} alt="طلاب في فصل" className="w-full h-56 object-cover" loading="lazy" />
              </div>
              <div className="absolute bottom-4 left-0 w-[55%] rounded-2xl overflow-hidden shadow-xl border border-[#99151f]/15">
                <img src={yemenVisuals.collageTwo} alt="طالبة تقرأ" className="w-full h-48 object-cover" loading="lazy" />
              </div>
              <div className="absolute top-44 right-[15%] w-[45%] rounded-2xl overflow-hidden shadow-xl border border-[#99151f]/15">
                <img src={yemenVisuals.collageThree} alt="بيئة تعليمية" className="w-full h-44 object-cover" loading="lazy" />
              </div>
            </div>

            <div data-reveal data-delay="140">
              <p className="text-[#99151f] font-bold mb-3 tracking-wider">الفصل الثالث • الرؤية والرسالة</p>
              <h3 className="text-3xl md:text-5xl font-black text-gray-900 md:leading-snug lg:leading-relaxed leading-tight mb-8">نحو منصة أولى وآمنة لكل طالب يمني</h3>

              <div className="space-y-6">
                <div className="rounded-2xl border-r-4 border-[#99151f] bg-[#fef2f2] p-6">
                  <h4 className="text-2xl font-extrabold text-[#99151f] mb-2">الرؤية</h4>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    أن نكون المنصة التعليمية الأولى والآمنة لكل طالب يمني، لضمان حقه في التعليم رغم التحديات.
                  </p>
                </div>
                <div className="rounded-2xl border-r-4 border-[#bf8d34] bg-[#fdfaf3] p-6">
                  <h4 className="text-2xl font-extrabold text-[#bf8d34] mb-2">الرسالة</h4>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    تقديم محتوى تعليمي تفاعلي مبسط يعتمد على المنهج اليمني الرسمي، باستخدام تقنيات ذكية تتناسب مع بيئة الإنترنت الضعيفة.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 rounded-3xl bg-gradient-to-r from-[#5a0c12] via-[#99151f] to-[#7f1d1d] text-white p-8 md:p-12 text-center shadow-xl" data-reveal>
            <p className="text-2xl md:text-4xl font-black leading-tight">
              نبراس ليست مشروعا مؤقتا، بل <span className="text-[#bf8d34]">نواة لنظام تعليمي رقمي جديد</span>.
            </p>
          </div>
        </div>
      </section>

      {/* ===== EPISODE 4 ===== */}
      <section className="py-20 md:py-28 bg-[#f7f3ed] relative overflow-hidden">
        <div className="absolute inset-0 geo-pattern-light opacity-50" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20 md:mb-28" data-reveal>
            <p className="text-[#99151f] font-bold mb-4 tracking-wider">الفصل الرابع • رحلة الطالب</p>
            <h3 className="text-3xl md:text-5xl lg:text-6xl font-black text-gray-900 md:leading-snug lg:leading-relaxed max-w-4xl mx-auto">
              صممنا تجربة تعليمية تشبه القصة،
              <br />
              <span className="text-[#bf8d34]">بسيطة وممتعة وعملية.</span>
            </h3>
          </div>

          <div className="space-y-24 md:space-y-32 relative">
            {/* connecting line for story effect */}
            <div className="hidden lg:block absolute top-0 bottom-0 left-1/2 w-px bg-[#99151f]/10 -translate-x-1/2"></div>

            {journeySteps.map((step, idx) => (
              <div
                key={step.badge}
                data-reveal
                data-delay={String(idx * 120)}
                className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                {/* Text Content */}
                <div className={`flex-1 flex flex-col ${idx % 2 === 0 ? 'lg:items-end lg:text-left lg:pl-12' : 'lg:items-start lg:text-right lg:pr-12'} items-center text-center`}>
                  <div className="inline-flex items-center gap-3 mb-6">
                    <span className="w-12 h-px bg-[#bf8d34]"></span>
                    <span className="text-[#bf8d34] font-bold tracking-wider">{step.badge}</span>
                    <span className="w-12 h-px bg-[#bf8d34]"></span>
                  </div>
                  <h4 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 leading-tight">{step.title}</h4>
                  <p className="text-gray-700 text-xl leading-relaxed max-w-lg">{step.description}</p>
                </div>

                {/* Central Node for Story Line */}
                <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full border-4 border-[#f7f3ed] bg-[#99151f] items-center justify-center shadow-lg z-10">
                  <span className="text-white font-bold font-mono">{idx + 1}</span>
                </div>

                {/* Image Content */}
                <div className={`flex-1 w-full max-w-2xl mx-auto ${idx % 2 === 0 ? 'lg:pr-8 xl:pr-12' : 'lg:pl-8 xl:pl-12'}`}>
                  <div className="relative rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-[#99151f]/10 bg-white group transition-transform duration-500 hover:-translate-y-2">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10"></div>
                    <Image
                      src={step.image}
                      alt={step.title}
                      width={1000}
                      height={600}
                      className="w-full h-auto object-cover relative z-0"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== EPISODE 5 ===== */}
      <section className="py-20 md:py-28 bg-[#fdfcfb] relative border-t border-gray-100/50">
        <div className="absolute inset-0 geo-pattern-light opacity-[0.03]" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20" data-reveal>
            <p className="text-[#bf8d34] font-bold mb-3 tracking-wider">الفصل الخامس • نموذج الأثر</p>
            <h3 className="text-3xl md:text-5xl font-black text-gray-900">أثر يتجاوز الشاشة إلى حياة الطالب</h3>
          </div>

          <div className="relative max-w-5xl mx-auto">
            {/* Horizontal Dashed Line (Desktop) */}
            <div className="hidden md:block absolute top-[39px] left-[16%] right-[16%] h-px border-t-2 border-dashed border-gray-200/80"></div>
            {/* Vertical Dashed Line (Mobile) */}
            <div className="md:hidden absolute top-10 bottom-10 right-[39px] w-px border-r-2 border-dashed border-gray-200/80"></div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
              {impactCards.map((card, idx) => (
                <div key={card.title} data-reveal data-delay={String(idx * 150)} className="relative flex flex-row md:flex-col items-start md:items-center gap-6 md:gap-8 group">
                  {/* Map Node / Pin */}
                  <div className="relative shrink-0 z-10">
                    <div className="absolute inset-0 bg-[#99151f]/5 rounded-full scale-100 opacity-0 group-hover:opacity-100 group-hover:scale-[1.3] transition-all duration-500"></div>
                    <div className="relative w-20 h-20 bg-white rounded-full border-2 border-gray-100 flex items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.04)] group-hover:border-[#99151f]/30 group-hover:shadow-[0_8px_30px_rgb(153,21,31,0.08)] transition-all duration-500">
                      <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-[#99151f] transition-colors duration-500">
                        <div className="w-3 h-3 rounded-full bg-gray-300 group-hover:bg-white transition-colors duration-500"></div>
                      </div>
                    </div>
                  </div>

                  {/* Text */}
                  <div className="flex-1 md:text-center pt-3 md:pt-0">
                    <h4 className="text-2xl md:text-3xl font-black text-gray-900 mb-3 group-hover:text-[#99151f] transition-colors duration-300">{card.title}</h4>
                    <p className="text-gray-600 leading-relaxed text-lg">{card.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== EPISODE 6 ===== */}
      <section id="volunteer" className="py-20 md:py-28 bg-[#1a1a1a] text-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-8 items-center max-w-6xl mx-auto">
            <div data-reveal className="order-2 lg:order-2">
              <div className="w-full mx-auto lg:mx-0 lg:ml-auto bg-white/5 border border-white/10 rounded-3xl p-8 md:p-10 text-center backdrop-blur-sm shadow-2xl">
                <h4 className="text-2xl md:text-3xl font-black text-white mb-4">انضم إلى فريق المتطوعين</h4>
                <p className="text-white/70 mb-8 leading-relaxed text-lg">
                  نحن نبحث دائماً عن شغوفين بالتعليم لمساعدتنا في بناء مستقبل أفضل للطلاب في اليمن.
                </p>
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSeFxTNXG0038lkivA6kyLV7Uhz7X0d6kDuxb7Vj3oMnecS6lw/viewform"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-[#bf8d34] text-white font-bold px-8 py-4 rounded-xl text-lg hover:bg-[#a67a2d] transition-all w-full"
                >
                  سجل كمتطوع الآن
                </a>
              </div>
            </div>

            <div data-reveal data-delay="180" className="order-1 lg:order-1 text-center lg:text-right lg:max-w-lg lg:mr-auto">
              <p className="text-[#bf8d34] font-bold mb-4 tracking-wider">الفصل السادس • الحركة</p>
              <h3 className="text-3xl md:text-5xl lg:text-6xl font-black mb-10 flex flex-col gap-5">
                <div>
                  <span className="ml-3 inline-block">صُنع</span>
                  <span className="inline-block text-[#bf8d34]">بشغف.</span>
                </div>
                <div>مدفوع</div>
                <div>بالمتطوعين.</div>
              </h3>
              <p className="text-white/80 text-lg leading-[1.8] mb-8">
                تعتمد نبراس على كوادر تطوعية من معلمين، كتاب محتوى، مصممين ومبرمجين؛ لتقديم تعليم عالي الجودة لكل طالب يمني.
              </p>
              <p className="text-white/65 leading-[1.8] italic mb-8">
                «سبقتنا دول عديدة في التعليم عن بعد، ونجحت في الوصول للمناطق الريفية بمنصات بسيطة ومحتوى مسجل».
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="relative py-12 bg-[#faf9f7] border-t border-gray-200">
        <div className="absolute inset-0 geo-pattern-light opacity-30" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-right">
              <Link href="https://nabras-v1.vercel.app/" className="inline-block mb-2">
                <Image src="/logos/NABRAS-v2-new.png" alt="نبراس" width={120} height={50}
                  className="h-10 w-auto object-contain drop-shadow-sm" />
              </Link>
              <p className="text-gray-500 text-sm">منصة تعليمية رقمية</p>
            </div>

            <div className="flex gap-4">
              {[
                { platform: 'facebook', url: 'https://www.facebook.com/people/Nibras-E-learning/pfbid02niQ6wAxeC5pAWCGov4tLurb4EPyC6vXuREyDgkkyavFW7QvfjNoQZ6d8ew5pJzzvl/?__tn__=-UC*F' },
                { platform: 'instagram', url: 'https://www.instagram.com/nibras.e.learning' },
                { platform: 'linkedin', url: 'https://www.linkedin.com/company/nibras-e-learning-platform/' },
              ].map(({ platform, url }) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-200 hover:bg-[#bf8d34] rounded-full flex items-center justify-center text-gray-500 hover:text-white transition-colors"
                  aria-label={platform}
                >
                  {platform === 'linkedin' && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                  )}
                  {platform === 'facebook' && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                  )}
                  {platform === 'instagram' && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
                  )}
                </a>
              ))}
            </div>

            <div className="text-center md:text-left">
              <div className="flex flex-col gap-2 mb-3">
                <span className="text-gray-500 text-sm font-bold border-b border-gray-200 pb-2 mb-1 inline-block">شركاء النجاح:</span>

                <div className="flex items-center justify-center md:justify-end gap-3 text-gray-700 text-sm">
                  <span className="font-medium">اتحاد الطلاب اليمنيين في ألمانيا</span>
                  <Image src="/images/yemeni-germany.png" alt="اتحاد الطلاب اليمنيين في ألمانيا" width={36} height={36} className="object-contain" />
                </div>

                <div className="flex items-center justify-center md:justify-end gap-3 text-gray-700 text-sm">
                  <span className="font-medium">اتحاد الطلاب اليمنيين في تركيا</span>
                  <Image src="/images/yemeni-turkey.png" alt="اتحاد الطلاب اليمنيين في تركيا" width={36} height={36} className="object-contain" />
                </div>

                <div className="flex items-center justify-center md:justify-end gap-3 text-gray-700 text-sm">
                  <span className="font-medium">اتحاد الطلاب اليمنيين في العراق</span>
                  <Image src="/images/yemeni-iraq.png" alt="اتحاد الطلاب اليمنيين في العراق" width={36} height={36} className="object-contain" />
                </div>
              </div>
              <p className="text-gray-400 text-xs mt-3">© {new Date().getFullYear()} نبراس - جميع الحقوق محفوظة</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
