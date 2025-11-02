import { useState, useEffect, useRef } from 'react';
import { DIFFICULTY_SETTINGS } from './utils/gameConfig';

export default function BeanCatcher({ difficulty = 'beginner', onComplete, timeLeft }) {
  const settings = DIFFICULTY_SETTINGS[difficulty].beanCatcher;
  const [score, setScore] = useState(0);
  const [cupPosition, setCupPosition] = useState(50); // percentage
  const [beans, setBeans] = useState([]);
  const gameAreaRef = useRef(null);
  const animationFrameRef = useRef(null);
  const lastUpdateRef = useRef(Date.now());

  useEffect(() => {
    // Spawn beans periodically
    const spawnInterval = setInterval(() => {
      spawnBean();
    }, 1200); // Slightly faster spawning

    // Start animation loop
    animateGame();

    return () => {
      clearInterval(spawnInterval);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const gameArea = gameAreaRef.current;
    if (!gameArea) return;

    // ✅ FIXED: Only track movement inside game area
    const handleMouseMove = (e) => {
      const rect = gameArea.getBoundingClientRect();
      const x = e.clientX - rect.left;
      
      // Only update if mouse is inside game area
      if (x >= 0 && x <= rect.width) {
        const percentage = (x / rect.width) * 100;
        setCupPosition(Math.max(5, Math.min(95, percentage)));
      }
    };

    // ✅ FIXED: Touch movement for mobile
    const handleTouchMove = (e) => {
      e.preventDefault(); // Prevent scrolling
      if (e.touches[0]) {
        const rect = gameArea.getBoundingClientRect();
        const x = e.touches[0].clientX - rect.left;
        
        if (x >= 0 && x <= rect.width) {
          const percentage = (x / rect.width) * 100;
          setCupPosition(Math.max(5, Math.min(95, percentage)));
        }
      }
    };

    // ✅ FIXED: Add keyboard controls
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        setCupPosition(pos => Math.max(5, pos - 5));
      } else if (e.key === 'ArrowRight') {
        setCupPosition(pos => Math.min(95, pos + 5));
      }
    };

    gameArea.addEventListener('mousemove', handleMouseMove);
    gameArea.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      gameArea.removeEventListener('mousemove', handleMouseMove);
      gameArea.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    // Check win condition
    if (score >= settings.targetScore) {
      onComplete({
        score,
        passed: true,
        isPerfect: score >= settings.targetScore * 1.5
      });
    }
  }, [score, settings.targetScore, onComplete]);

  const spawnBean = () => {
    const newBean = {
      id: Date.now() + Math.random(),
      x: Math.random() * 80 + 10, // 10% to 90% to keep fully on screen
      y: -5, // Start slightly above
      type: Math.random() > 0.75 ? 'bad' : 'good' // 25% chance of bad bean
    };
    setBeans(prev => [...prev, newBean]);
  };

  const animateGame = () => {
    const now = Date.now();
    const deltaTime = (now - lastUpdateRef.current) / 16.67; // Normalize to 60fps
    lastUpdateRef.current = now;

    setBeans(prevBeans => {
      const updatedBeans = prevBeans
        .map(bean => ({
          ...bean,
          y: bean.y + (settings.fallSpeed * deltaTime) // Smooth animation
        }))
        .filter(bean => {
          // Check collision with cup (larger collision area)
          if (bean.y >= 82 && bean.y <= 95) {
            const distance = Math.abs(bean.x - cupPosition);
            if (distance < 10) { // Slightly larger collision area
              // Caught!
              if (bean.type === 'good') {
                setScore(s => s + 1);
              } else {
                setScore(s => Math.max(0, s - 2)); // Penalty for bad beans
              }
              return false; // Remove bean
            }
          }
          // Remove beans that fell off screen
          return bean.y < 105;
        });

      return updatedBeans;
    });

    animationFrameRef.current = requestAnimationFrame(animateGame);
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '1.5rem',
      width: '100%',
      maxWidth: '500px'
    }}>
      <div style={{
        display: 'flex',
        gap: '2rem',
        fontSize: '1.2rem',
        fontWeight: '600',
        color: '#1F2937'
      }}>
        <div>Score: <span style={{ color: '#10B981', fontSize: '1.5rem' }}>{score}</span></div>
        <div>Target: <span style={{ color: '#F59E0B', fontSize: '1.5rem' }}>{settings.targetScore}</span></div>
      </div>

      <div
        ref={gameAreaRef}
        style={{
          position: 'relative',
          width: '100%',
          height: '450px',
          backgroundColor: '#FFF7ED',
          borderRadius: '1rem',
          border: '4px solid #D97706',
          overflow: 'hidden',
          cursor: 'none',
          boxShadow: '0 8px 24px rgba(0,0,0,0.1)'
        }}
      >
        {/* Guide Lines (subtle) */}
        <div style={{
          position: 'absolute',
          top: '85%',
          left: 0,
          right: 0,
          height: '2px',
          background: 'rgba(217, 119, 6, 0.2)',
          pointerEvents: 'none'
        }} />

        {/* Falling Beans */}
        {beans.map(bean => (
          <div
            key={bean.id}
            style={{
              position: 'absolute',
              left: `${bean.x}%`,
              top: `${bean.y}%`,
              fontSize: '2.5rem',
              transform: 'translate(-50%, -50%)',
              transition: 'none',
              pointerEvents: 'none',
              userSelect: 'none',
              filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))',
              animation: bean.type === 'bad' ? 'wobble 0.5s infinite' : 'none'
            }}
          >
            {bean.type === 'good' ? '🫘' : '🔥'}
          </div>
        ))}

        {/* Cup */}
        <div
          style={{
            position: 'absolute',
            left: `${cupPosition}%`,
            bottom: '30px',
            transform: 'translateX(-50%)',
            fontSize: '4rem',
            transition: 'left 0.05s linear', // Smoother transition
            pointerEvents: 'none',
            userSelect: 'none',
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))'
          }}
        >
          ☕
        </div>

        {/* Mouse Indicator (shows where cup will move) */}
        <div
          style={{
            position: 'absolute',
            bottom: '10px',
            left: 0,
            right: 0,
            textAlign: 'center',
            color: '#6B7280',
            fontSize: '0.75rem',
            fontWeight: '600',
            opacity: 0.6,
            pointerEvents: 'none'
          }}
        >
          Move mouse/finger or use ← → keys
        </div>
      </div>

      <div style={{
        fontSize: '0.875rem',
        color: '#6B7280',
        textAlign: 'center',
        maxWidth: '400px',
        padding: '1rem',
        background: 'rgba(255, 255, 255, 0.5)',
        borderRadius: '0.75rem',
        border: '2px solid rgba(217, 119, 6, 0.2)'
      }}>
        <div style={{ marginBottom: '0.5rem' }}>🫘 <strong>Catch beans:</strong> +1 point</div>
        <div style={{ marginBottom: '0.5rem' }}>🔥 <strong>Avoid fire:</strong> -2 points</div>
        <div style={{ fontWeight: '700', color: '#D97706', fontSize: '1rem' }}>
          Catch {settings.targetScore} beans to win!
        </div>
      </div>

      <style>{`
        @keyframes wobble {
          0%, 100% { transform: translate(-50%, -50%) rotate(-5deg); }
          50% { transform: translate(-50%, -50%) rotate(5deg); }
        }
      `}</style>
    </div>
  );
}