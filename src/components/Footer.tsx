import React from 'react';

const Footer: React.FC = () => {
  const wrap: React.CSSProperties = { 
    padding: '48px 24px', 
    textAlign: 'center', 
    fontSize: 16, 
    color: 'inherit',
    background: 'linear-gradient(135deg, rgba(45,27,78,0.5), rgba(26,11,46,0.5))',
    backdropFilter: 'blur(10px)',
    borderTop: '1px solid rgba(148,163,184,0.1)',
    marginTop: '80px'
  };
  
  const mainText: React.CSSProperties = {
    fontSize: 18,
    color: '#cbd5e1',
    marginBottom: 16,
    fontWeight: 500,
    letterSpacing: '0.01em'
  };
  
  const small: React.CSSProperties = { 
    color: '#94a3b8',
    fontSize: 15,
    fontWeight: 500,
    lineHeight: 1.6
  };

  return (
    <footer style={wrap}>
      <div style={mainText}>
        Made with <span style={{ 
          color: '#ec4899',
          fontSize: 20,
          display: 'inline-block',
          animation: 'pulse 1.5s ease-in-out infinite'
        }}>❤️</span> by{' '}
        <strong style={{ 
          background: 'linear-gradient(135deg, #f59e0b, #ec4899)', 
          WebkitBackgroundClip: 'text', 
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          fontWeight: 800
        }}>
          Sahnawaz Alam
        </strong>
      </div>
      <div style={small}>
        <span style={{ color: '#e0e7ff' }}>Email:</span> shanawajalam20@gmail.com 
        {' • '}
        <span style={{ color: '#e0e7ff' }}>GitHub:</span>{' '}
        <span style={{ 
          background: 'linear-gradient(135deg, #f59e0b, #ec4899)', 
          WebkitBackgroundClip: 'text', 
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          fontWeight: 700
        }}>
          Sahnawaz786
        </span>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.2); }
        }
      `}</style>
    </footer>
  );
};

export default Footer;