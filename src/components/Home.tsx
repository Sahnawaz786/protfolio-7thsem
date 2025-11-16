import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const container: React.CSSProperties = { 
    maxWidth: 1100, 
    margin: '0 auto', 
    padding: '80px 24px',
    minHeight: '100vh'
  };
  
  const heroCard: React.CSSProperties = {
    padding: 48,
    borderRadius: 24,
    boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
    background: 'linear-gradient(135deg, rgba(45,27,78,0.95), rgba(26,11,46,0.95))',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(148,163,184,0.1)'
  };
  
  const aside: React.CSSProperties = { minWidth: 260, marginTop: 32 };

  return (
    <section style={container}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 32 }}>
        <div style={heroCard}>
          <h1 style={{ 
            margin: 0, 
            fontSize: 52, 
            fontWeight: 900, 
            color: '#f0f9ff', 
            letterSpacing: '-0.02em', 
            lineHeight: 1.1 
          }}>
            Hi, I'm <span style={{ 
              background: 'linear-gradient(135deg, #f59e0b, #ec4899)', 
              WebkitBackgroundClip: 'text', 
              WebkitTextFillColor: 'transparent', 
              backgroundClip: 'text' 
            }}>Sahnawaz Alam</span> 👋
          </h1>

          <p style={{ 
            color: '#cbd5e1', 
            marginTop: 20, 
            lineHeight: 1.8, 
            fontSize: 20, 
            fontWeight: 400 
          }}>
            Full Stack Developer • CSE Student at GIMT — I build responsive web apps and clean UIs using React & TypeScript.
          </p>

          <div style={{ display: 'flex', gap: 16, marginTop: 32 }}>
            <Link
              to="/projects"
              style={{
                padding: '16px 32px',
                borderRadius: 12,
                background: 'linear-gradient(135deg, #f59e0b, #ec4899)',
                color: '#ffffff',
                fontWeight: 700,
                textDecoration: 'none',
                fontSize: 16,
                boxShadow: '0 10px 30px rgba(245,158,11,0.3)',
                transition: 'all 0.3s ease'
              }}
            >
              View Projects
            </Link>

            <Link
              to="/about"
              style={{
                padding: '16px 32px',
                borderRadius: 12,
                border: '2px solid rgba(148,163,184,0.3)',
                color: '#f1f5f9',
                textDecoration: 'none',
                fontSize: 16,
                fontWeight: 600,
                background: 'rgba(30,41,59,0.5)',
                transition: 'all 0.3s ease'
              }}
            >
              About Me
            </Link>
          </div>

          <div style={{ marginTop: 40 }}>
            <div style={{ 
              color: '#94a3b8', 
              fontSize: 14, 
              fontWeight: 700, 
              textTransform: 'uppercase', 
              letterSpacing: '0.1em' 
            }}>
              Tech Stack
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 16 }}>
              {['React','TypeScript','Node.js','Tailwind/CSS','MongoDB'].map(s => (
                <div
                  key={s}
                  style={{
                    padding: '12px 20px',
                    borderRadius: 10,
                    background: 'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(236,72,153,0.15))',
                    fontWeight: 600,
                    color: '#e0e7ff',
                    fontSize: 15,
                    border: '1px solid rgba(245,158,11,0.2)',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }}
                >
                  {s}
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside style={aside}>
          <div style={{
            padding: 36,
            borderRadius: 20,
            background: 'linear-gradient(135deg, rgba(45,27,78,0.95), rgba(26,11,46,0.95))',
            boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(148,163,184,0.1)'
          }}>
            <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
              <div style={{ 
                width: 96, 
                height: 96, 
                borderRadius: 20, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                fontWeight: 900, 
                fontSize: 32,
                background: 'linear-gradient(135deg, #f59e0b, #ec4899)', 
                color: '#ffffff',
                boxShadow: '0 10px 30px rgba(245,158,11,0.3)'
              }}>
                SA
              </div>
              <div>
                <div style={{ 
                  fontWeight: 800, 
                  fontSize: 22, 
                  color: '#f0f9ff', 
                  letterSpacing: '-0.01em' 
                }}>
                  Sahnawaz Alam
                </div>
                <div style={{ 
                  opacity: 0.8, 
                  fontSize: 16, 
                  color: '#cbd5e1', 
                  marginTop: 4 
                }}>
                  Full Stack Developer
                </div>
              </div>
            </div>

            <div style={{ 
              marginTop: 28, 
              paddingTop: 24, 
              borderTop: '1px solid rgba(148,163,184,0.1)' 
            }}>
              <div style={{ 
                fontSize: 14, 
                opacity: 0.7, 
                color: '#94a3b8', 
                textTransform: 'uppercase', 
                letterSpacing: '0.1em', 
                fontWeight: 700 
              }}>
                Contact
              </div>
              <div style={{ 
                marginTop: 12, 
                fontSize: 16, 
                color: '#e0e7ff', 
                fontWeight: 500 
              }}>
                shanawajalam20@gmail.com
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Home;