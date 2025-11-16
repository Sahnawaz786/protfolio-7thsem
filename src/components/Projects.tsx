import React from 'react';

type Project = { title: string; desc: string; repo: string; demo: string };

const Projects: React.FC = () => {
  const projects: Project[] = [
    { title: 'AquadropHub water Delivery System', desc: 'MERN app for water delivery sysetm.', repo: 'https://github.com/Sahnawaz786/aquadrophub', demo: 'https://aquadrophub.vercel.app/' },
    { title: 'Task Manager', desc: 'Task Management System using JS.', repo: 'https://github.com/Sahnawaz786/Todo_javaScript', demo: '#' },
    { title: 'Portfolio Website', desc: 'This portfolio site built with React and TypeScript.', repo: 'https://github.com/Sahnawaz786/my_protfolio_web', demo: ' https://sahnawazalam.netlify.app/' },
    { title: 'Flipkart clone', desc: 'Simple Flipkart clone using JS', repo: 'https://github.com/Sahnawaz786/ecommerce', demo: 'https://sahnawaz786.github.io/ecommerce/html/index1.html' },
  ];

  const container: React.CSSProperties = { 
    maxWidth: 1100, 
    margin: '0 auto', 
    padding: '80px 24px',
    minHeight: '100vh'
  };
  
  const gridStyle: React.CSSProperties = { 
    display: 'grid', 
    gap: 24, 
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' 
  };
  
  const cardStyle: React.CSSProperties = { 
    padding: 32, 
    borderRadius: 20, 
    background: 'linear-gradient(135deg, rgba(45,27,78,0.95), rgba(26,11,46,0.95))',
    boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(148,163,184,0.1)',
    minHeight: 180, 
    display: 'flex', 
    flexDirection: 'column', 
    justifyContent: 'space-between',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease'
  };

  return (
    <section style={container}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: 48,
        flexWrap: 'wrap',
        gap: 16
      }}>
        <h1 style={{ 
          margin: 0, 
          fontSize: 48, 
          fontWeight: 900, 
          color: '#f0f9ff',
          letterSpacing: '-0.02em'
        }}>
          Projects
        </h1>
        <div style={{ 
          fontSize: 18, 
          color: '#94a3b8',
          fontWeight: 500,
          letterSpacing: '0.02em'
        }}>
          Selected work & prototypes
        </div>
      </div>

      <div style={{ marginTop: 24, ...gridStyle }}>
        {projects.map((p, i) => (
          <article 
            style={cardStyle} 
            key={i}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 24px 70px rgba(245,158,11,0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.4)';
            }}
          >
            <div>
              <h3 style={{ 
                margin: 0, 
                fontSize: 24, 
                fontWeight: 800, 
                color: '#f0f9ff',
                letterSpacing: '-0.01em',
                marginBottom: 12
              }}>
                {p.title}
              </h3>
              <p style={{ 
                margin: '12px 0 0', 
                fontSize: 16, 
                lineHeight: 1.7,
                color: '#cbd5e1'
              }}>
                {p.desc}
              </p>
            </div>

            <div style={{ 
              display: 'flex', 
              gap: 16, 
              marginTop: 24,
              paddingTop: 20,
              borderTop: '1px solid rgba(148,163,184,0.1)'
            }}>
              <a 
                href={p.repo} 
                target="_blank" 
                rel="noreferrer" 
                style={{ 
                  color: '#fbbf24',
                  fontWeight: 700,
                  textDecoration: 'none',
                  fontSize: 15,
                  padding: '8px 16px',
                  borderRadius: 8,
                  background: 'rgba(245,158,11,0.12)',
                  transition: 'all 0.2s ease',
                  border: '1px solid rgba(245,158,11,0.2)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(245,158,11,0.2)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(245,158,11,0.12)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                View Repo
              </a>
              <a 
                href={p.demo} 
                target="_blank" 
                rel="noreferrer" 
                style={{ 
                  color: '#ec4899',
                  fontWeight: 700,
                  textDecoration: 'none',
                  fontSize: 15,
                  padding: '8px 16px',
                  borderRadius: 8,
                  background: 'rgba(236,72,153,0.12)',
                  transition: 'all 0.2s ease',
                  border: '1px solid rgba(236,72,153,0.2)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(236,72,153,0.2)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(236,72,153,0.12)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                Live Demo
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;