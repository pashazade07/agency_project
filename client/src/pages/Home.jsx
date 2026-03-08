import { useLanguage } from '../contexts/LanguageContext';
import { Link } from 'react-router-dom';
import { Briefcase, Plane } from 'lucide-react';
import './Home.css';

const Home = () => {
  const { t } = useLanguage();

  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-background"></div>
        <div className="container hero-content">
          <h1 className="hero-title gradient-text">{t('hero_title')}</h1>
          <p className="hero-subtitle">{t('hero_subtitle')}</p>
          
          <div className="hero-actions">
            <Link to="/jobs" className="action-card glass hover-lift">
              <div className="icon-wrapper primary-icon">
                <Briefcase size={32} />
              </div>
              <div className="action-text">
                <h2>{t('nav_jobs')}</h2>
                <p>Explore opportunities and build your career abroad.</p>
              </div>
              <button className="btn btn-primary">{t('btn_explore_jobs')}</button>
            </Link>

            <Link to="/travel-visa" className="action-card glass hover-lift">
              <div className="icon-wrapper secondary-icon">
                <Plane size={32} />
              </div>
              <div className="action-text">
                <h2>{t('nav_travel')}</h2>
                <p>Hassle-free visa applications and travel planning.</p>
              </div>
              <button className="btn btn-secondary">{t('btn_apply_visa')}</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
