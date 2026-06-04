import React from 'react';
import { Bot, Image as ImageIcon, PenTool, Edit3, Layout } from 'lucide-react';

const AITools = () => {
  const tools = [
    { name: 'ChatGPT', use: 'Writing, Coding & Problem Solving', icon: <Bot /> },
    { name: 'Gemini', use: 'Research & Information Gathering', icon: <Bot /> },
    { name: 'Canva AI', use: 'Graphic Design & Presentations', icon: <ImageIcon /> },
    { name: 'Grammarly', use: 'Writing Assistant & Grammar Check', icon: <PenTool /> },
    { name: 'Notion AI', use: 'Note-taking & Organization', icon: <Layout /> }
  ];

  return (
    <section className="section" style={{backgroundColor: 'var(--bg-secondary)'}} id="tools">
      <div className="container">
        <h2 style={{marginBottom: '3rem'}}>AI Tools for Students</h2>
        <div className="grid grid-cols-3">
          {tools.map((t, idx) => (
            <div className="card" key={idx} style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
              <div style={{padding: '1rem', backgroundColor: 'var(--bg-primary)', borderRadius: 'var(--radius-full)', color: 'var(--primary-color)'}}>
                {React.cloneElement(t.icon, { size: 28 })}
              </div>
              <div>
                <h3 style={{marginBottom: '0.25rem', fontSize: '1.25rem'}}>{t.name}</h3>
                <p style={{marginBottom: 0, fontSize: '0.875rem'}}>{t.use}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AITools;
