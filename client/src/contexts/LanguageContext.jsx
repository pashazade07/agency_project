import { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

const translations = {
  EN: {
    nav_home: "Home",
    nav_jobs: "Jobs",
    nav_travel: "Travel & Visa",
    nav_contact: "Contact",
    hero_title: "Your Gateway to Global Opportunities",
    hero_subtitle: "Expert consultancy for overseas employment and travel visas.",
    btn_explore_jobs: "Explore Job Openings",
    btn_apply_visa: "Apply for Visa",
    footer_tagline: "Empowering your global journey.",
    footer_rights: "© 2026 Agency. All rights reserved.",
    language: "Language",
    jobs_title: "Overseas Job Postings",
    jobs_subtitle: "Find your next career opportunity abroad.",
    visa_title: "Tourist & Visa Services",
    visa_subtitle: "Seamless visa processing and tailored travel packages."
  },
  TR: {
    nav_home: "Ana Sayfa",
    nav_jobs: "İş İlanları",
    nav_travel: "Seyahat & Vize",
    nav_contact: "İletişim",
    hero_title: "Küresel Fırsatlara Açılan Kapınız",
    hero_subtitle: "Yurtdışı istihdam ve seyahat vizeleri için uzman danışmanlık.",
    btn_explore_jobs: "İş İlanlarını İncele",
    btn_apply_visa: "Vize Başvurusu Yap",
    footer_tagline: "Küresel yolculuğunuzu güçlendiriyoruz.",
    footer_rights: "© 2026 Acente. Tüm hakları saklıdır.",
    language: "Dil",
    jobs_title: "Yurtdışı İş İlanları",
    jobs_subtitle: "Yurtdışındaki yeni kariyer fırsatınızı bulun.",
    visa_title: "Turistik & Vize Hizmetleri",
    visa_subtitle: "Sorunsuz vize işlemleri ve özel seyahat paketleri."
  },
  RU: {
    nav_home: "Главная",
    nav_jobs: "Вакансии",
    nav_travel: "Путешествия и Визы",
    nav_contact: "Контакты",
    hero_title: "Ваш путь к глобальным возможностям",
    hero_subtitle: "Экспертные консультации по трудоустройству за рубежом и туристическим визам.",
    btn_explore_jobs: "Смотреть вакансии",
    btn_apply_visa: "Подать на визу",
    footer_tagline: "Расширяем ваши глобальные горизонты.",
    footer_rights: "© 2026 Агентство. Все права защищены.",
    language: "Язык",
    jobs_title: "Вакансии за рубежом",
    jobs_subtitle: "Найдите свою следующую карьерную возможность за границей.",
    visa_title: "Туристические и визовые услуги",
    visa_subtitle: "Беспрепятственное оформление виз и индивидуальные туристические пакеты."
  },
  UK: {
    nav_home: "Головна",
    nav_jobs: "Вакансії",
    nav_travel: "Подорожі та Візи",
    nav_contact: "Контакти",
    hero_title: "Ваш шлях до глобальних можливостей",
    hero_subtitle: "Експертні консультації з працевлаштування за кордоном та туристичних віз.",
    btn_explore_jobs: "Переглянути вакансії",
    btn_apply_visa: "Подати на візу",
    footer_tagline: "Розширюємо ваші глобальні горизонти.",
    footer_rights: "© 2026 Агентство. Всі права захищені.",
    language: "Мова",
    jobs_title: "Вакансії за кордоном",
    jobs_subtitle: "Знайдіть свою наступну кар'єрну можливість за кордоном.",
    visa_title: "Туристичні та візові послуги",
    visa_subtitle: "Безперешкодне оформлення віз та індивідуальні туристичні пакети."
  }
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState('TR');

  const t = (key) => {
    return translations[lang][key] || key;
  };

  const changeLanguage = (newLang) => {
    setLang(newLang);
  };

  return (
    <LanguageContext.Provider value={{ lang, t, changeLanguage, availableLangs: Object.keys(translations) }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
