const NotFoundVisual = () => (
  <div style={{ position: 'relative', width: 200, height: 200, margin: '0 auto 2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle,rgba(124,58,237,0.2) 0%,transparent 70%)', borderRadius: '50%', animation: 'pulseGlow 3s ease-in-out infinite' }} />
    <div style={{ width: 140, height: 140, background: 'linear-gradient(135deg,rgba(124,58,237,0.15),rgba(6,182,212,0.15))', border: '2px solid rgba(124,58,237,0.4)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 64, position: 'relative', zIndex: 2 }}>
      🌌
    </div>
    <div style={{ position: 'absolute', inset: -20, borderRadius: '50%', border: '1px dashed rgba(124,58,237,0.3)', animation: 'orbitSpin 10s linear infinite' }} />
    <div style={{ position: 'absolute', inset: -40, borderRadius: '50%', border: '1px solid rgba(6,182,212,0.15)', animation: 'orbitSpin 18s linear infinite reverse' }} />
    <style>{`
      @keyframes pulseGlow{0%,100%{opacity:0.5;transform:scale(1)}50%{opacity:1;transform:scale(1.1)}}
      @keyframes orbitSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
    `}</style>
  </div>
);

export default NotFoundVisual;
