import React, { createContext, useContext, useState } from 'react';

type Language = 'en' | 'ja';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.about': 'About Us',
    'nav.contact': 'Contact',
    
    // Hero
    'hero.title': 'HANAMICHI PATH FOR HAPPINESS',
    'hero.subtitle': 'Since 2019',
    'hero.tagline': 'Guiding Your Educational Journey to Success',
    
    // Vision
    'vision.title': 'VISION',
    'vision.aspire.title': 'Aspire to Be',
    'vision.aspire.desc': 'Support students in becoming who they aspire to be',
    'vision.partner.title': 'Partner with Parents',
    'vision.partner.desc': "Partner with parents to nurture their children's growth",
    'vision.foster.title': 'Foster Learners',
    'vision.foster.desc': 'Foster open-minded, compassionate, and curious learners',
    
    // Mission
    'mission.title': 'MISSION STRATEGY',
    'mission.subtitle': 'Our comprehensive approach prepares students for success at every stage of their educational journey and beyond.',
    'mission.budgeting.title': 'Budgeting and Financial Planning',
    'mission.budgeting.desc': 'Comprehensive financial planning for university life',
    'mission.career.title': 'Career Preparation',
    'mission.career.desc': 'Preparing for careers in global companies',
    'mission.expanding.title': 'Expanding Opportunities',
    'mission.expanding.desc': 'Opening doors to future possibilities worldwide',
    'mission.path.title': 'Creating Your Path',
    'mission.path.desc': 'Building your own Hanamichi — a path to success',
    'mission.confidence.title': 'Building Confidence',
    'mission.confidence.desc': 'Developing confidence for the next stage of life',
    
    // Services
    'services.title': 'SERVICES',
    'services.career.title': 'Career Counseling',
    'services.career.desc': 'Professional guidance for your future career path',
    'services.ib.title': 'IB Student Support',
    'services.ib.desc': 'Specialized guidance for International Baccalaureate students',
    'services.learning.title': 'Future and Learning Design',
    'services.learning.desc': 'Customized educational planning tailored to your goals',
    'services.university.title': 'University Application Support',
    'services.university.desc': 'Comprehensive assistance with university applications',
    'services.study.title': 'Study Abroad Programs',
    'services.study.desc': 'Opportunities in Europe, America, Asia, and Oceania',
    'services.scholarship.title': 'Scholarship Assistance',
    'services.scholarship.desc': 'Help securing financial aid and scholarships',
    'services.pathway.title': 'University Pathway Abroad',
    'services.pathway.desc': 'Academic and sports pathways to international universities',
    'services.mandarin.title': 'Mandarin Chinese Lessons',
    'services.mandarin.desc': 'Language instruction for global opportunities',
    
    // About
    'about.title': 'ABOUT US',
    'about.message': 'Everyone has a place where they feel at home — where they truly belong — in this vast world. As we face dramatic changes every day, we sincerely hope that each of us can live a happy and fulfilling life.',
    'about.message2': 'At Hanamichi, we are committed to ensuring that your children have enriching experiences that inspire and guide their future. We are Hanamichi — a path to success and happiness.',
    'about.ceo': 'Hanamichi CEO,',
    'about.ceo.name': 'Tomo-Bella Suzuki',
    'about.matriculation.title': 'HANAMICHI COLLEGE COUNSELLOR MATRICULATION',
    'about.matriculation.subtitle': 'Our students have successfully gained admission to universities across the globe. We are proud to have guided students to institutions in the following countries:',
    'about.record.title': 'OUR RECORD',
    'about.record.partnerships': 'High School Partnerships',
    'about.record.partnerships.desc': 'College counseling and international outreach at high schools',
    'about.record.collaborations': 'University Collaborations',
    'about.record.collaborations.desc': 'International consultant at University of Shih Chien, Massey University Japan Partnership, Taiwan Academic and Sports Japan Partnership',
    'about.record.guidance': 'Student Guidance Programs',
    'about.record.guidance.desc': 'IB college guidance, overseas universities guidance, university preparation and application workshops',
    'about.record.specialized': 'Specialized Services',
    'about.record.specialized.desc': 'Taiwan university application guidance, Mandarin Chinese lessons, alumni caravan events',
    'about.record.tours': 'International Study Tours',
    'about.record.tours.desc': 'Study tours in Taiwan, Finland, Estonia, and Ireland; campus tours; academic and athletic tours',
    'about.testimonial': '"Hanamichi has been instrumental in helping countless students achieve their dreams of studying abroad and building successful futures."',
    
    // Contact
    'contact.title': 'CONTACT',
    'contact.location': 'Location',
    'contact.location.value': 'Hyogo, Japan',
    'contact.phone': 'Phone',
    'contact.email': 'Email',
    'contact.message': "We're here to help guide your educational journey. Reach out to us today to learn more about how Hanamichi can support your path to success.",
    'contact.form.name': 'Your Name',
    'contact.form.email': 'Your Email',
    'contact.form.phone': 'Phone Number',
    'contact.form.message': 'Message',
    'contact.form.submit': 'Send Message',
    'contact.form.success': 'Thank you for your message! We will get back to you soon.',
  },
  ja: {
    // Navigation
    'nav.home': 'ホーム',
    'nav.services': 'サービス',
    'nav.about': '私たちについて',
    'nav.contact': 'お問い合わせ',
    
    // Hero
    'hero.title': 'ハナミチ - 幸せへの道',
    'hero.subtitle': '2019年設立',
    'hero.tagline': 'あなたの教育の旅を成功へと導きます',
    
    // Vision
    'vision.title': 'ビジョン',
    'vision.aspire.title': '志を持つ',
    'vision.aspire.desc': '生徒が志す人物になることをサポートします',
    'vision.partner.title': '保護者とのパートナーシップ',
    'vision.partner.desc': '保護者と協力して子供たちの成長を育みます',
    'vision.foster.title': '学習者を育成',
    'vision.foster.desc': 'オープンマインドで思いやりがあり、好奇心旺盛な学習者を育成します',
    
    // Mission
    'mission.title': 'ミッション戦略',
    'mission.subtitle': '私たちの包括的なアプローチは、教育の旅のあらゆる段階で生徒の成功を準備します。',
    'mission.budgeting.title': '予算と財務計画',
    'mission.budgeting.desc': '大学生活のための包括的な財務計画',
    'mission.career.title': 'キャリア準備',
    'mission.career.desc': 'グローバル企業でのキャリアに向けた準備',
    'mission.expanding.title': '機会の拡大',
    'mission.expanding.desc': '世界中の将来の可能性への扉を開く',
    'mission.path.title': 'あなたの道を創る',
    'mission.path.desc': '成功への道である、あなた自身のハナミチを築く',
    'mission.confidence.title': '自信を築く',
    'mission.confidence.desc': '人生の次のステージに向けた自信を育む',
    
    // Services
    'services.title': 'サービス',
    'services.career.title': 'キャリアカウンセリング',
    'services.career.desc': '将来のキャリアパスに関する専門的なガイダンス',
    'services.ib.title': 'IB学生サポート',
    'services.ib.desc': '国際バカロレア学生のための専門的なガイダンス',
    'services.learning.title': '未来と学習デザイン',
    'services.learning.desc': '目標に合わせたカスタマイズされた教育計画',
    'services.university.title': '大学出願サポート',
    'services.university.desc': '大学出願に関する包括的な支援',
    'services.study.title': '海外留学プログラム',
    'services.study.desc': 'ヨーロッパ、アメリカ、アジア、オセアニアでの機会',
    'services.scholarship.title': '奨学金サポート',
    'services.scholarship.desc': '経済的援助と奨学金の確保を支援',
    'services.pathway.title': '海外大学進学パスウェイ',
    'services.pathway.desc': '国際大学への学術・スポーツパスウェイ',
    'services.mandarin.title': '中国語レッスン',
    'services.mandarin.desc': 'グローバルな機会のための言語指導',
    
    // About
    'about.title': '私たちについて',
    'about.message': '誰もが自分の居場所を感じられる場所 — 本当に属していると感じられる場所 — がこの広い世界にあります。毎日劇的な変化に直面する中、私たちは心から、一人ひとりが幸せで充実した人生を送ることができることを願っています。',
    'about.message2': 'ハナミチでは、お子様が将来を鼓舞し導く豊かな経験を得られるよう努めています。私たちはハナミチ — 成功と幸せへの道です。',
    'about.ceo': 'ハナミチCEO',
    'about.ceo.name': '鈴木智子',
    'about.matriculation.title': 'ハナミチカレッジカウンセラー進学実績',
    'about.matriculation.subtitle': '私たちの生徒は世界中の大学への入学を成功させています。以下の国々の教育機関に生徒を導いたことを誇りに思います。',
    'about.record.title': '私たちの実績',
    'about.record.partnerships': '高校との提携',
    'about.record.partnerships.desc': '高校でのカレッジカウンセリングと国際的なアウトリーチ',
    'about.record.collaborations': '大学との連携',
    'about.record.collaborations.desc': '実践大学国際コンサルタント、マッセイ大学日本パートナーシップ、台湾アカデミック・スポーツ日本パートナーシップ',
    'about.record.guidance': '学生指導プログラム',
    'about.record.guidance.desc': 'IBカレッジガイダンス、海外大学ガイダンス、大学準備・出願ワークショップ',
    'about.record.specialized': '専門サービス',
    'about.record.specialized.desc': '台湾大学出願ガイダンス、中国語レッスン、卒業生キャラバンイベント',
    'about.record.tours': '国際スタディツアー',
    'about.record.tours.desc': '台湾、フィンランド、エストニア、アイルランドでのスタディツアー、キャンパスツアー、学術・スポーツツアー',
    'about.testimonial': '「ハナミチは、数え切れないほどの生徒が海外留学の夢を実現し、成功した未来を築くのを支援してきました。」',
    
    // Contact
    'contact.title': 'お問い合わせ',
    'contact.location': '所在地',
    'contact.location.value': '兵庫県、日本',
    'contact.phone': '電話',
    'contact.email': 'メール',
    'contact.message': 'あなたの教育の旅をサポートするためにここにいます。ハナミチがあなたの成功への道をどのようにサポートできるかについて、今すぐお問い合わせください。',
    'contact.form.name': 'お名前',
    'contact.form.email': 'メールアドレス',
    'contact.form.phone': '電話番号',
    'contact.form.message': 'メッセージ',
    'contact.form.submit': '送信',
    'contact.form.success': 'お問い合わせありがとうございます！早急にご連絡いたします。',
  },
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('ja');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'ja' : 'en');
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
