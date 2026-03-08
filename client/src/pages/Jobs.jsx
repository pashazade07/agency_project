import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Search, MapPin, BriefcaseIcon } from 'lucide-react';
import './Jobs.css';

const Jobs = () => {
  const { t } = useLanguage();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8000/api/jobs')
      .then(res => res.json())
      .then(data => {
        setJobs(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching jobs:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="jobs-page container">
      <div className="page-header">
        <h1 className="gradient-text">{t('jobs_title')}</h1>
        <p className="page-subtitle">{t('jobs_subtitle')}</p>
      </div>

      <div className="search-bar glass">
        <div className="search-input-wrapper">
          <Search size={20} className="text-muted" />
          <input type="text" placeholder="Search by job title or keyword..." />
        </div>
        <button className="btn btn-primary">Search</button>
      </div>

      {loading ? (
        <div className="loader">Loading jobs...</div>
      ) : (
        <div className="jobs-grid">
          {jobs.map(job => (
            <div key={job.id} className="job-card glass hover-lift">
              <div className="job-card-header">
                <h3>{job.title}</h3>
                <span className="job-type">{job.type}</span>
              </div>
              
              <div className="job-details">
                <div className="detail-item">
                  <MapPin size={16} />
                  <span>{job.location}</span>
                </div>
                <div className="detail-item">
                  <BriefcaseIcon size={16} />
                  <span>{job.salary}</span>
                </div>
              </div>
              
              <p className="job-desc">{job.desc}</p>
              
              <button className="btn btn-outline btn-full">Apply Now</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Jobs;
