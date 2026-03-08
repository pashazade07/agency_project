import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { PlaneTakeoff, ShieldCheck, Clock } from 'lucide-react';
import './TravelAndVisa.css';

const TravelAndVisa = () => {
  const { t } = useLanguage();
  const [services, setServices] = useState([]);
  
  const [formData, setFormData] = useState({ name: '', email: '', destination: '' });
  const [submitStatus, setSubmitStatus] = useState('');

  useEffect(() => {
    fetch('http://localhost:8000/api/services')
      .then(res => res.json())
      .then(data => setServices(data))
      .catch(err => console.error("Error fetching services:", err));
  }, []);

  const getIcon = (title) => {
    if (title.includes('Tourist')) return <PlaneTakeoff size={24} />;
    if (title.includes('Work')) return <ShieldCheck size={24} />;
    return <Clock size={24} />;
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus('Submitting...');
    try {
      const res = await fetch('http://localhost:8000/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setSubmitStatus('Success! We will contact you soon.');
        setFormData({ name: '', email: '', destination: '' });
      } else {
        setSubmitStatus('Failed to submit. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setSubmitStatus('Error submitting form.');
    }
  };

  return (
    <div className="travel-page container">
      <div className="page-header">
        <h1 className="gradient-text">{t('visa_title')}</h1>
        <p className="page-subtitle">{t('visa_subtitle')}</p>
      </div>

      <div className="services-grid">
        {services.map((srv) => (
          <div key={srv.id} className="service-card glass hover-lift">
            <div className="service-icon">{getIcon(srv.title)}</div>
            <h3>{srv.title}</h3>
            <p>{srv.desc}</p>
          </div>
        ))}
      </div>

      <div className="consultation-section glass">
        <div className="consultation-info">
          <h2>Need Personalized Advice?</h2>
          <p>Book a free 15-minute consultation with one of our visa experts. We'll assess your profile and provide viable options.</p>
        </div>
        
        <form className="consultation-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="John Doe" required />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="john@example.com" required />
          </div>
          <div className="form-group">
            <label>Destination Country</label>
            <input type="text" name="destination" value={formData.destination} onChange={handleInputChange} placeholder="e.g. Canada, Germany" required />
          </div>
          <button type="submit" className="btn btn-secondary btn-full">
            {submitStatus === 'Submitting...' ? 'Submitting...' : 'Request Consultation'}
          </button>
          {submitStatus && submitStatus !== 'Submitting...' && (
            <p style={{ marginTop: '1rem', color: submitStatus.includes('Success') ? 'var(--secondary-color)' : 'red' }}>
              {submitStatus}
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default TravelAndVisa;
