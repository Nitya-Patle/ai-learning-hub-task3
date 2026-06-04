import React from 'react';
import { Award, BookOpen, UserCheck, Code } from 'lucide-react';

const Scholarships = () => {
  const scholarships = [
    { title: 'Government Grants', desc: 'Central and state government scholarships for rural students.', deadline: 'Ongoing', icon: <Award /> },
    { title: 'STEM Scholarships', desc: 'Financial support for pursuing Science, Tech, Engineering, Math.', deadline: 'June 30', icon: <BookOpen /> },
    { title: 'Women in Tech', desc: 'Special grants for female students in computer science.', deadline: 'July 15', icon: <UserCheck /> },
    { title: 'Skill Development', desc: 'Grants to cover certification costs for coding and AI.', deadline: 'August 1', icon: <Code /> },
  ];

  return (
    <section className="section container" id="scholarships">
      <div className="text-center" style={{marginBottom: '3rem'}}>
        <h2>Scholarships & Opportunities</h2>
        <p>Explore financial aid and opportunities to boost your education.</p>
      </div>
      <div className="grid grid-cols-4">
        {scholarships.map((s, idx) => (
          <div className="card" key={idx}>
            <div style={{color: 'var(--accent-color)', marginBottom: '1rem'}}>{React.cloneElement(s.icon, { size: 32 })}</div>
            <h3 style={{fontSize: '1.25rem'}}>{s.title}</h3>
            <p style={{fontSize: '0.875rem', marginBottom: '1rem'}}>{s.desc}</p>
            <div style={{fontSize: '0.875rem', fontWeight: 'bold', marginBottom: '1rem', color: 'var(--secondary-color)'}}>Deadline: {s.deadline}</div>
            <button className="btn btn-secondary" style={{width: '100%', padding: '0.5rem'}}>Apply Now</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Scholarships;
