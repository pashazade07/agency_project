import { useLanguage } from '../contexts/LanguageContext';
import { Globe } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const { t, lang, changeLanguage, availableLangs } = useLanguage();

  return (
    <footer className="footer glass">
      <div className="container footer-content">
        <div className="footer-brand">
          <h3 className="gradient-text">AgencyGlobal</h3>
          <p className="footer-tagline">{t('footer_tagline')}</p>
        </div>
        
        <div className="footer-language">
          <div className="lang-label">
            <Globe size={18} />
            <span>{t('language')}:</span>
          </div>
          <div className="lang-buttons">
            {availableLangs.map((l) => (
              <button
                key={l}
                className={`lang-btn ${lang === l ? 'active' : ''}`}
                onClick={() => changeLanguage(l)}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>{t('footer_rights')}</p>
      </div>
    </footer>
  );
};

export default Footer;
