import React from 'react';

const About: React.FC = () => {
  const container: React.CSSProperties = { 
    maxWidth: 1100, 
    margin: '0 auto', 
    padding: '80px 24px',
    minHeight: '100vh'
  };
  
  const grid: React.CSSProperties = { 
    display: 'grid', 
    gap: 32, 
    gridTemplateColumns: '1fr', 
    alignItems: 'start' 
  };
  
  const card: React.CSSProperties = { 
    padding: 48, 
    borderRadius: 24, 
    background: 'linear-gradient(135deg, rgba(45,27,78,0.95), rgba(26,11,46,0.95))',
    boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(148,163,184,0.1)'
  };

  return (
    <section style={container}>
      <div style={grid as React.CSSProperties}>
        <div style={card}>
          <h2 style={{ 
            marginTop: 0, 
            fontSize: 42, 
            fontWeight: 900, 
            color: '#f0f9ff',
            letterSpacing: '-0.02em',
            marginBottom: 24
          }}>
            About Me
          </h2>
          
          <p style={{ 
            fontSize: 20, 
            lineHeight: 1.8, 
            color: '#cbd5e1',
            marginBottom: 32
          }}>
            I'm <strong style={{ 
              background: 'linear-gradient(135deg, #f59e0b, #ec4899)', 
              WebkitBackgroundClip: 'text', 
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontWeight: 800
            }}>Sahnawaz Alam</strong>, a Computer Science student at GIMT and a Full Stack developer focused on building usable, accessible, and performant web applications.
          </p>

          <h3 style={{ 
            marginBottom: 12, 
            fontSize: 24, 
            fontWeight: 800, 
            color: '#f0f9ff',
            letterSpacing: '-0.01em'
          }}>
            What I do
          </h3>
          <p style={{ 
            fontSize: 18, 
            lineHeight: 1.8, 
            color: '#94a3b8',
            marginBottom: 32
          }}>
            I build web apps using React, TypeScript, and the MERN stack. I enjoy solving UI problems and learning backend patterns.
          </p>

          <h3 style={{ 
            marginTop: 24, 
            marginBottom: 16, 
            fontSize: 24, 
            fontWeight: 800, 
            color: '#f0f9ff',
            letterSpacing: '-0.01em'
          }}>
            Tech & Tools
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 16 }}>
            {['React','TypeScript','Node.js','Express','MongoDB','Git'].map(s => (
              <div 
                key={s} 
                style={{ 
                  padding: '12px 20px', 
                  borderRadius: 10, 
                  background: 'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(236,72,153,0.15))',
                  fontWeight: 600,
                  fontSize: 15,
                  color: '#e0e7ff',
                  border: '1px solid rgba(245,158,11,0.2)',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}
              >
                {s}
              </div>
            ))}
          </div>
        </div>

        <aside style={card}>
          <h3 style={{ 
            marginTop: 0, 
            fontSize: 24, 
            fontWeight: 800, 
            color: '#f0f9ff',
            letterSpacing: '-0.01em',
            marginBottom: 16
          }}>
            Education
          </h3>
          <p style={{ 
            fontSize: 18, 
            color: '#cbd5e1',
            lineHeight: 1.6
          }}>
            <strong style={{ fontWeight: 700, color: '#e0e7ff' }}>CSE — GIMT</strong>
          </p>

          <div style={{ 
            height: 1, 
            background: 'rgba(148,163,184,0.1)', 
            margin: '28px 0' 
          }} />

          <h3 style={{ 
            marginTop: 0, 
            fontSize: 24, 
            fontWeight: 800, 
            color: '#f0f9ff',
            letterSpacing: '-0.01em',
            marginBottom: 16
          }}>
            Contact
          </h3>
          <p style={{ 
            fontSize: 18, 
            color: '#cbd5e1',
            lineHeight: 1.6,
            wordBreak: 'break-word'
          }}>
            <strong style={{ fontWeight: 600, color: '#e0e7ff' }}>shanawajalam20@gmail.com</strong>
          </p>

          <div style={{ 
            height: 1, 
            background: 'rgba(148,163,184,0.1)', 
            margin: '28px 0' 
          }} />

          <h3 style={{ 
            marginTop: 0, 
            fontSize: 24, 
            fontWeight: 800, 
            color: '#f0f9ff',
            letterSpacing: '-0.01em',
            marginBottom: 16
          }}>
            Social
          </h3>
          <p style={{ 
            fontSize: 18, 
            color: '#cbd5e1',
            lineHeight: 1.6
          }}>
            <strong style={{ fontWeight: 600, color: '#e0e7ff' }}>GitHub: </strong>
            <span style={{ 
              background: 'linear-gradient(135deg, #f59e0b, #ec4899)', 
              WebkitBackgroundClip: 'text', 
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontWeight: 700
            }}>Sahnawaz786</span>
          </p>
        </aside>
      </div>
    </section>
  );
};

export default About;