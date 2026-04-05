import { useEffect, useRef } from 'react';

const Background = () => {
  const particlesRef = useRef(null);

  useEffect(() => {
    const container = particlesRef.current;
    if (!container) return;
    container.innerHTML = '';
    for (let i = 0; i < 30; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.cssText = `left:${Math.random()*100}%;animation-duration:${Math.random()*15+10}s;animation-delay:${Math.random()*10}s;width:${Math.random()*3+1}px;height:${Math.random()*3+1}px;background:${Math.random()>0.5?'var(--accent)':'var(--accent2)'};`;
      container.appendChild(p);
    }
  }, []);

  return (
    <>
      <div className="bg-grid" />
      <div className="bg-orbs">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>
      <div className="particles" ref={particlesRef} />
    </>
  );
};

export default Background;
