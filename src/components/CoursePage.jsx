import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, PlayCircle, FileText, CheckCircle2, Award, Download } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const courseDetails = {
  'digital-literacy': {
    titleEn: 'Digital Literacy Masterclass',
    titleHi: 'डिजिटल साक्षरता मास्टरक्लास',
    descEn: 'Learn how to use computers, browse the internet safely, and send emails.',
    descHi: 'कंप्यूटर का उपयोग करना, सुरक्षित रूप से इंटरनेट ब्राउज़ करना और ईमेल भेजना सीखें।',
    modules: [
      { nameEn: 'Introduction to Computers', nameHi: 'कंप्यूटर का परिचय', type: 'video', duration: '15 mins' },
      { nameEn: 'Internet Safety & Scams', nameHi: 'इंटरनेट सुरक्षा और घोटाले', type: 'reading', duration: '10 mins' },
      { nameEn: 'Using Google Search effectively', nameHi: 'Google सर्च का प्रभावी ढंग से उपयोग करना', type: 'video', duration: '20 mins' }
    ]
  },
  'ai-fundamentals': {
    titleEn: 'AI Fundamentals & Tools',
    titleHi: 'AI के मूल सिद्धांत और उपकरण',
    descEn: 'Understand what AI is and how to use ChatGPT to help with your studies.',
    descHi: 'समझें कि AI क्या है और अपनी पढ़ाई में मदद के लिए ChatGPT का उपयोग कैसे करें।',
    modules: [
      { nameEn: 'What is Artificial Intelligence?', nameHi: 'आर्टिफिशियल इंटेलिजेंस क्या है?', type: 'video', duration: '25 mins' },
      { nameEn: 'Prompt Engineering Basics', nameHi: 'प्रॉम्प्ट इंजीनियरिंग की मूल बातें', type: 'reading', duration: '15 mins' },
      { nameEn: 'AI in Daily Life', nameHi: 'दैनिक जीवन में AI', type: 'video', duration: '10 mins' }
    ]
  }
};

const Certificate = ({ studentName, courseName }) => (
  <div className="card animate-fade-in" style={{
    marginTop: '3rem',
    border: '8px solid var(--primary-color)',
    padding: '3rem',
    textAlign: 'center',
    background: 'linear-gradient(135deg, var(--bg-primary), var(--bg-secondary))',
    position: 'relative',
    overflow: 'hidden'
  }}>
    <div style={{position: 'absolute', top: '-50px', right: '-50px', opacity: '0.1'}}>
      <Award size={200} color="var(--primary-color)" />
    </div>
    <Award size={64} color="var(--accent-color)" style={{marginBottom: '1rem'}} />
    <h2 style={{fontSize: '2.5rem', marginBottom: '0.5rem', fontFamily: 'serif'}}>Certificate of Completion</h2>
    <p style={{fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '2rem'}}>This is proudly presented to</p>
    <h1 style={{fontSize: '3rem', color: 'var(--primary-color)', borderBottom: '2px solid var(--border-color)', display: 'inline-block', paddingBottom: '0.5rem', marginBottom: '2rem'}}>{studentName || 'Student Name'}</h1>
    <p style={{fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '1rem'}}>For successfully completing the course</p>
    <h3 style={{fontSize: '1.5rem'}}>{courseName}</h3>
    <div style={{marginTop: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end'}}>
      <div style={{textAlign: 'center'}}>
        <div style={{borderBottom: '1px solid var(--text-primary)', width: '150px', marginBottom: '0.5rem'}}></div>
        <span style={{fontSize: '0.875rem'}}>Date: {new Date().toLocaleDateString()}</span>
      </div>
      <div style={{textAlign: 'center'}}>
        <div style={{borderBottom: '1px solid var(--text-primary)', width: '150px', marginBottom: '0.5rem', fontStyle: 'italic', fontSize: '1.25rem'}}>AI Learning Hub</div>
        <span style={{fontSize: '0.875rem'}}>Platform Signature</span>
      </div>
    </div>
    <button className="btn btn-primary" style={{marginTop: '3rem'}} onClick={() => alert("Downloading certificate... (Demo)")}>
      <Download size={20} style={{marginRight: '0.5rem'}} /> Download Certificate
    </button>
  </div>
);

const CoursePage = () => {
  const { id } = useParams();
  const { lang } = useLanguage();
  
  const course = courseDetails[id] || {
    titleEn: 'Course Overview', titleHi: 'कोर्स अवलोकन',
    descEn: 'Explore the syllabus and start learning today.', descHi: 'पाठ्यक्रम का अन्वेषण करें और आज ही सीखना शुरू करें।',
    modules: [{ nameEn: 'Module 1', nameHi: 'मॉड्यूल 1', type: 'reading', duration: '5 mins' }]
  };

  const title = lang === 'hi' ? course.titleHi : course.titleEn;
  const desc = lang === 'hi' ? course.descHi : course.descEn;

  const [completedModules, setCompletedModules] = useState({});
  const [studentName, setStudentName] = useState("");

  const handleComplete = (idx) => {
    setCompletedModules(prev => ({...prev, [idx]: true}));
  };

  const totalModules = course.modules.length;
  const completedCount = Object.keys(completedModules).length;
  const progressPercentage = (completedCount / totalModules) * 100;
  const isCourseComplete = completedCount === totalModules;

  return (
    <div className="section container" style={{paddingTop: '8rem', minHeight: '80vh'}}>
      <Link to="/" className="btn btn-secondary" style={{marginBottom: '2rem', display: 'inline-flex', padding: '0.5rem 1rem'}}>
        <ArrowLeft size={20} /> {lang === 'hi' ? 'वापस जाएं' : 'Go Back'}
      </Link>
      
      <div className="card" style={{borderTop: '4px solid var(--primary-color)'}}>
        <h1 style={{fontSize: '2.5rem', marginBottom: '1rem', background: 'none', WebkitTextFillColor: 'initial', color: 'var(--text-primary)'}}>{title}</h1>
        <p style={{fontSize: '1.25rem', marginBottom: '2rem'}}>{desc}</p>
        
        {/* Progress Tracker */}
        <div style={{marginBottom: '3rem'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem'}}>
            <span style={{fontWeight: '600'}}>{lang === 'hi' ? 'आपकी प्रगति' : 'Your Progress'}</span>
            <span style={{fontWeight: '600', color: 'var(--primary-color)'}}>{Math.round(progressPercentage)}%</span>
          </div>
          <div style={{width: '100%', height: '12px', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-full)', overflow: 'hidden'}}>
            <div style={{width: `${progressPercentage}%`, height: '100%', backgroundColor: 'var(--primary-color)', transition: 'width 0.5s ease-out'}}></div>
          </div>
        </div>
        
        <h2 style={{marginBottom: '1.5rem'}}>{lang === 'hi' ? 'पाठ्यक्रम' : 'Syllabus'}</h2>
        <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
          {course.modules.map((mod, idx) => {
            const isCompleted = completedModules[idx];
            return (
              <div key={idx} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.5rem', 
                backgroundColor: isCompleted ? 'var(--bg-secondary)' : 'var(--bg-primary)', 
                borderRadius: 'var(--radius-md)', 
                border: `1px solid ${isCompleted ? 'var(--secondary-color)' : 'var(--border-color)'}`,
                transition: 'all 0.3s'
              }}>
                <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
                  {isCompleted ? <CheckCircle2 color="var(--secondary-color)" size={28}/> : (mod.type === 'video' ? <PlayCircle color="var(--primary-color)" size={28}/> : <FileText color="var(--accent-color)" size={28}/>)}
                  <div>
                    <div style={{fontWeight: '600', fontSize: '1.125rem', color: isCompleted ? 'var(--text-secondary)' : 'var(--text-primary)', textDecoration: isCompleted ? 'line-through' : 'none'}}>
                      {lang === 'hi' ? mod.nameHi : mod.nameEn}
                    </div>
                    <div style={{fontSize: '0.875rem', color: 'var(--text-secondary)'}}>{mod.type.toUpperCase()} • {mod.duration}</div>
                  </div>
                </div>
                <div>
                  {!isCompleted ? (
                    <button className="btn btn-primary" onClick={() => handleComplete(idx)} style={{padding: '0.5rem 1rem'}}>
                      {lang === 'hi' ? 'पूरा करें' : 'Mark Complete'}
                    </button>
                  ) : (
                    <span style={{color: 'var(--secondary-color)', fontWeight: '600'}}>{lang === 'hi' ? 'पूरा हुआ' : 'Completed'}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Certificate Generator Section */}
        {isCourseComplete && (
          <div className="animate-fade-in" style={{marginTop: '4rem', padding: '2rem', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)'}}>
            <h2 style={{textAlign: 'center', color: 'var(--primary-color)'}}>🎉 Congratulations!</h2>
            <p style={{textAlign: 'center', marginBottom: '2rem'}}>You have successfully completed the course. Generate your certificate below.</p>
            
            <div style={{maxWidth: '400px', margin: '0 auto', display: 'flex', gap: '1rem'}}>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Enter your full name" 
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
              />
            </div>
            
            <Certificate studentName={studentName} courseName={title} />
          </div>
        )}

      </div>
    </div>
  );
};

export default CoursePage;
