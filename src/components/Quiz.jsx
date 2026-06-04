import React, { useState } from 'react';
import { Brain, ArrowRight, CheckCircle2 } from 'lucide-react';

const Quiz = () => {
  const [step, setStep] = useState(0);
  const [result, setResult] = useState(null);

  const questions = [
    { question: 'What do you enjoy most?', options: ['Solving logic puzzles', 'Designing visuals', 'Analyzing information', 'Helping people'] },
    { question: 'Which subject do you prefer?', options: ['Math/Computer Science', 'Art/Design', 'Science/Statistics', 'Social Studies'] }
  ];

  const handleAnswer = () => {
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setResult({ title: 'AI Engineer', desc: 'Based on your logical thinking and preference for technical subjects, you would excel in building AI models and systems. Start with Python!' });
    }
  };

  const resetQuiz = () => {
    setStep(0);
    setResult(null);
  };

  return (
    <section className="section container" id="quiz">
      <div className="card" style={{maxWidth: '800px', margin: '0 auto', textAlign: 'center', background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.05), rgba(139, 92, 246, 0.05))', border: '1px solid var(--primary-color)'}}>
        <div style={{display: 'flex', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--primary-color)'}}>
          <Brain size={48} />
        </div>
        <h2 style={{marginBottom: '1rem'}}>AI Career Recommendation Quiz</h2>
        <p style={{marginBottom: '2rem'}}>Answer a few simple questions to discover your ideal tech career path!</p>

        {!result ? (
          <div>
            <h3 style={{marginBottom: '1.5rem', fontSize: '1.25rem'}}>Question {step + 1} of {questions.length}</h3>
            <p style={{fontSize: '1.125rem', fontWeight: '500', marginBottom: '2rem'}}>{questions[step].question}</p>
            <div className="grid grid-cols-2" style={{gap: '1rem', textAlign: 'left'}}>
              {questions[step].options.map((opt, idx) => (
                <button key={idx} onClick={handleAnswer} className="btn" style={{justifyContent: 'flex-start', padding: '1rem', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', borderRadius: 'var(--radius-md)'}}>
                  <div style={{width: '24px', height: '24px', borderRadius: '50%', border: '2px solid var(--border-color)', marginRight: '0.5rem'}} />
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="animate-fade-in">
            <div style={{display: 'flex', justifyContent: 'center', marginBottom: '1rem', color: '#10b981'}}>
              <CheckCircle2 size={64} />
            </div>
            <h3 style={{fontSize: '1.5rem', color: 'var(--primary-color)', marginBottom: '1rem'}}>Recommended Path: {result.title}</h3>
            <p style={{fontSize: '1.125rem', marginBottom: '2rem'}}>{result.desc}</p>
            <button onClick={resetQuiz} className="btn btn-primary">Retake Quiz</button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Quiz;
