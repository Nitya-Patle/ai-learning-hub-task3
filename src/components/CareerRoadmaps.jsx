import React from 'react';
import { ArrowRight } from 'lucide-react';

const CareerRoadmaps = () => {
  const roadmaps = [
    { title: 'Web Developer', steps: ['HTML/CSS', 'JavaScript', 'React', 'Projects', 'Internship'] },
    { title: 'Data Analyst', steps: ['Excel', 'SQL', 'Python', 'Data Viz', 'Portfolio'] },
    { title: 'AI Engineer', steps: ['Python', 'Machine Learning', 'AI Projects', 'Internship', 'Job'] },
    { title: 'Graphic Designer', steps: ['Design Basics', 'Canva', 'Figma', 'Portfolio', 'Freelance'] }
  ];

  return (
    <section className="section container" id="roadmaps">
      <h2 style={{marginBottom: '3rem'}}>Career Roadmaps</h2>
      <div className="grid grid-cols-2">
        {roadmaps.map((map, idx) => (
          <div className="card" key={idx}>
            <h3 style={{marginBottom: '1.5rem', color: 'var(--primary-color)'}}>{map.title}</h3>
            <div style={{display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center'}}>
              {map.steps.map((step, stepIdx) => (
                <React.Fragment key={stepIdx}>
                  <div style={{padding: '0.5rem 1rem', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-full)', fontSize: '0.875rem', fontWeight: '500'}}>
                    {step}
                  </div>
                  {stepIdx < map.steps.length - 1 && <ArrowRight size={16} color="var(--text-secondary)" />}
                </React.Fragment>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CareerRoadmaps;
