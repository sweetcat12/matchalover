import { useState, useEffect, useRef } from 'react';
import { DIFFICULTY_SETTINGS } from './utils/gameConfig';

function BeanCatcher({ difficulty = 'beginner', onComplete, timeLeft }) {
  const settings = DIFFICULTY_SETTINGS[difficulty].beanCatcher;
  const [score, setScore] = useState(0);
  const [cupPosition, setCupPosition] = useState(50); // percentage
  const [beans, setBeans] = useState([]);
  const gameAreaRef = useRef(null);
  const animationFrameRef = useRef(null);

  useEffect(() => {
    // Spawn beans periodically
    const spawnInterval = setInterval(() => {
      spawnBean();
    }, 1500);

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
    // Mouse movement
    const handleMouseMove = (e) => {
      if (gameAreaRef.current) {
        const rect = gameAreaRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const percentage = (x / rect.width) * 100;
        setCupPosition(Math.max(10, Math.min(90, percentage)));
      }
    };

    // Touch movement for mobile
    const handleTouchMove = (e) => {
      if (gameAreaRef.current && e.touches[0]) {
        const rect = gameAreaRef.current.getBoundingClientRect();
        const x = e.touches[0].clientX - rect.left;
        const percentage = (x / rect.width) * 100;
        setCupPosition(Math.max(10, Math.min(90, percentage)));
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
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
  }, [score]);

  const spawnBean = () => {
    const newBean = {
      id: Date.now() + Math.random(),
      x: Math.random() * 90 + 5, // 5% to 95% to keep on screen
      y: 0,
      type: Math.random() > 0.8 ? 'bad' : 'good' // 20% chance of bad bean
    };
    setBeans(prev => [...prev, newBean]);
  };

  const animateGame = () => {
    setBeans(prevBeans => {
      const updatedBeans = prevBeans
        .map(bean => ({
          ...bean,
          y: bean.y + settings.fallSpeed
        }))
        .filter(bean => {
          // Check collision with cup
          if (bean.y >= 85 && bean.y <= 95) {
            const distance = Math.abs(bean.x - cupPosition);
            if (distance < 8) {
              // Caught!
              if (bean.type === 'good') {
                setScore(s => s + 1);
              } else {
                setScore(s => Math.max(0, s - 1));
              }
              return false; // Remove bean
            }
          }
          // Remove beans that fell off screen
          return bean.y < 100;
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
        <div>Score: {score}</div>
        <div>Target: {settings.targetScore}</div>
      </div>

      <div
        ref={gameAreaRef}
        style={{
          position: 'relative',
          width: '100%',
          height: '400px',
          backgroundColor: '#FFF7ED',
          borderRadius: '1rem',
          border: '3px solid #D97706',
          overflow: 'hidden',
          cursor: 'none'
        }}
      >
        {/* Falling Beans */}
        {beans.map(bean => (
          <div
            key={bean.id}
            style={{
              position: 'absolute',
              left: `${bean.x}%`,
              top: `${bean.y}%`,
              fontSize: '2rem',
              transform: 'translate(-50%, -50%)',
              transition: 'none',
              pointerEvents: 'none',
              userSelect: 'none'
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
            bottom: '20px',
            transform: 'translateX(-50%)',
            fontSize: '3rem',
            transition: 'left 0.1s ease-out',
            pointerEvents: 'none',
            userSelect: 'none',
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))'
          }}
        >
          ☕
        </div>
      </div>

      <div style={{
        fontSize: '0.875rem',
        color: '#6B7280',
        textAlign: 'center',
        maxWidth: '400px'
      }}>
        <div>Move your mouse/finger to catch beans! 🫘</div>
        <div>Avoid burnt beans! 🔥</div>
        <div style={{ marginTop: '0.5rem', fontWeight: '600', color: '#D97706' }}>
          Catch {settings.targetScore} beans to win!
        </div>
      </div>
    </div>
  );
}

export default BeanCatcher;