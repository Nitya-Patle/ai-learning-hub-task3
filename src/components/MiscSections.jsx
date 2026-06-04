import React from 'react';
import { Search, MapPin, Users, Calendar, Download } from 'lucide-react';

export const ResourceLibrary = () => (
  <section className="section container" id="resources">
    <div className="text-center" style={{marginBottom: '3rem'}}>
      <h2>Resource Library</h2>
      <p>Access free study notes, tutorials, and practice tests.</p>
      <div style={{maxWidth: '500px', margin: '2rem auto', position: 'relative'}}>
        <input type="text" className="form-input" placeholder="Search resources..." style={{paddingLeft: '2.5rem', borderRadius: 'var(--radius-full)'}} />
        <Search size={20} color="var(--text-secondary)" style={{position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)'}} />
      </div>
    </div>
    <div className="grid grid-cols-3">
      {['Python Basics Notes PDF', 'Web Dev Interview Questions', 'Mathematics Grade 10 Formula Sheet'].map((res, idx) => (
        <div className="card" key={idx} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div style={{fontWeight: '500', fontSize: '0.875rem'}}>{res}</div>
          <button className="btn" style={{padding: '0.5rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '50%'}}>
            <Download size={18} color="var(--primary-color)" />
          </button>
        </div>
      ))}
    </div>
  </section>
);

export const SuccessStories = () => (
  <section className="section" style={{backgroundColor: 'var(--bg-secondary)'}} id="stories">
    <div className="container">
      <h2 style={{marginBottom: '3rem'}}>Success Stories</h2>
      <div className="grid grid-cols-2">
        <div className="card">
          <div style={{display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem'}}>
            <div style={{width: '60px', height: '60px', borderRadius: '50%', backgroundColor: 'var(--primary-color)'}}></div>
            <div>
              <h4 style={{marginBottom: 0}}>Ramesh Kumar</h4>
              <span style={{fontSize: '0.875rem', color: 'var(--text-secondary)'}}>Village: Nandgaon</span>
            </div>
          </div>
          <p style={{fontStyle: 'italic', marginBottom: 0}}>
            "This platform helped me learn web development from scratch and secure my first internship! The AI tools made understanding code so much easier."
          </p>
        </div>
        <div className="card">
          <div style={{display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem'}}>
            <div style={{width: '60px', height: '60px', borderRadius: '50%', backgroundColor: 'var(--secondary-color)'}}></div>
            <div>
              <h4 style={{marginBottom: 0}}>Priya Sharma</h4>
              <span style={{fontSize: '0.875rem', color: 'var(--text-secondary)'}}>Village: Kolar</span>
            </div>
          </div>
          <p style={{fontStyle: 'italic', marginBottom: 0}}>
            "Thanks to the career guidance and scholarship section, I was able to fund my STEM degree and learn Python!"
          </p>
        </div>
      </div>
    </div>
  </section>
);

export const InteractiveMap = () => (
  <section className="section container text-center">
    <h2>Our Impact Map</h2>
    <p style={{marginBottom: '2rem'}}>See where we are transforming lives.</p>
    <div style={{width: '100%', height: '400px', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-xl)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', border: '1px solid var(--border-color)'}}>
      <div style={{textAlign: 'center'}}>
        <MapPin size={48} color="var(--primary-color)" style={{marginBottom: '1rem'}} />
        <h3>Interactive Map Loading...</h3>
        <p>100+ Villages Connected</p>
      </div>
    </div>
  </section>
);

export const Volunteer = () => (
  <section className="section container" id="volunteer">
    <div className="grid grid-cols-2" style={{alignItems: 'center', gap: '4rem'}}>
      <div>
        <h2 style={{textAlign: 'left', marginBottom: '1.5rem'}}>Become a Mentor</h2>
        <p>Help shape future leaders by sharing your knowledge and expertise. Join our initiative to empower rural students.</p>
        <ul style={{marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem'}}>
          <li style={{display: 'flex', alignItems: 'center', gap: '1rem'}}><Users color="var(--primary-color)"/> Mentor students online</li>
          <li style={{display: 'flex', alignItems: 'center', gap: '1rem'}}><Calendar color="var(--primary-color)"/> Conduct weekend workshops</li>
        </ul>
      </div>
      <div className="card">
        <form>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input type="text" className="form-input" placeholder="John Doe" />
          </div>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input type="email" className="form-input" placeholder="john@example.com" />
          </div>
          <div className="form-group">
            <label className="form-label">Skills / Area of Interest</label>
            <input type="text" className="form-input" placeholder="e.g. React, Data Science" />
          </div>
          <button className="btn btn-primary" style={{width: '100%'}}>Join as Volunteer</button>
        </form>
      </div>
    </div>
  </section>
);

export const FAQ = () => {
  const faqs = [
    { q: 'Is the platform free?', a: 'Yes, all our educational resources and programs are completely free for rural students.' },
    { q: 'Do I need technical knowledge?', a: 'Not at all! Our courses start from the very basics of digital literacy.' },
    { q: 'Are certificates available?', a: 'Yes, upon completing a track, you will receive a verified certificate.' },
  ];

  return (
    <section className="section" style={{backgroundColor: 'var(--bg-secondary)'}} id="faq">
      <div className="container" style={{maxWidth: '800px'}}>
        <h2 style={{marginBottom: '3rem', textAlign: 'center'}}>Frequently Asked Questions</h2>
        <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
          {faqs.map((faq, idx) => (
            <div className="card" key={idx}>
              <h4 style={{marginBottom: '0.5rem', fontSize: '1.125rem'}}>{faq.q}</h4>
              <p style={{marginBottom: 0, fontSize: '0.95rem'}}>{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
