import { useState } from 'react';

const GAMES = [
  { id: 'memory', name: 'Memory Match', emoji: '🎴', color: '#FF6B6B' },
  { id: 'bean-catcher', name: 'Bean Catcher', emoji: '🫘', color: '#4ECDC4' },
  { id: 'quiz', name: 'Coffee Quiz', emoji: '🧠', color: '#FFE66D' }
];

export default function GameWheel({ onGameSelected }) {
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [selectedGame, setSelectedGame] = useState(null);

  const spinWheel = () => {
    if (spinning) return;

    setSpinning(true);
    
    // Random rotation (3-5 full spins + random position)
    const spins = 3 + Math.random() * 2;
    const randomDegree = Math.random() * 360;
    const finalRotation = rotation + (spins * 360) + randomDegree;
    
    setRotation(finalRotation);

    // Determine selected game
    setTimeout(() => {
      const normalizedRotation = finalRotation % 360;
      const gameIndex = Math.floor((normalizedRotation / 360) * GAMES.length);
      const selected = GAMES[gameIndex];
      
      setSelectedGame(selected);
      setSpinning(false);
      
      // Wait a moment to show selection, then start game
      setTimeout(() => {
        onGameSelected(selected.id);
      }, 1500);
    }, 3000);
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '400px',
      padding: '2rem'
    }}>
      <h2 style={{
        fontSize: '2rem',
        fontWeight: 'bold',
        color: '#1F2937',
        marginBottom: '1rem',
        textAlign: 'center'
      }}>
        🎉 Time to Play!
      </h2>
      
      <p style={{
        fontSize: '1.1rem',
        color: '#6B7280',
        marginBottom: '2rem',
        textAlign: 'center'
      }}>
        Spin the wheel to discover your game!
      </p>

      {/* Wheel Container */}
      <div style={{ position: 'relative', marginBottom: '2rem' }}>
        {/* Pointer */}
        <div style={{
          position: 'absolute',
          top: '-30px',
          left: '50%',
          transform: 'translateX(-50%)',
          fontSize: '2rem',
          zIndex: 10
        }}>
          ▼
        </div>

        {/* Wheel */}
        <div style={{
          width: '280px',
          height: '280px',
          borderRadius: '50%',
          border: '8px solid #D97706',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          background: 'white',
          boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
          transform: `rotate(${rotation}deg)`,
          transition: spinning ? 'transform 3s cubic-bezier(0.25, 0.1, 0.25, 1)' : 'none'
        }}>
          {GAMES.map((game, index) => {
            const angle = (360 / GAMES.length) * index;
            const radius = 90;
            const x = Math.cos((angle - 90) * Math.PI / 180) * radius;
            const y = Math.sin((angle - 90) * Math.PI / 180) * radius;

            return (
              <div
                key={game.id}
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  transform: `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${-rotation}deg)`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.25rem',
                  transition: spinning ? 'transform 3s cubic-bezier(0.25, 0.1, 0.25, 1)' : 'none'
                }}
              >
                <div style={{
                  fontSize: '3rem',
                  filter: spinning ? 'blur(2px)' : 'none',
                  transition: 'filter 0.3s'
                }}>
                  {game.emoji}
                </div>
                <div style={{
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  color: '#1F2937',
                  textAlign: 'center',
                  whiteSpace: 'nowrap'
                }}>
                  {game.name}
                </div>
              </div>
            );
          })}

          {/* Center Button */}
          <button
            onClick={spinWheel}
            disabled={spinning}
            style={{
              position: 'absolute',
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: spinning 
                ? 'linear-gradient(135deg, #9CA3AF, #6B7280)' 
                : 'linear-gradient(135deg, #F59E0B, #D97706)',
              border: '4px solid white',
              color: 'white',
              fontSize: '1.5rem',
              fontWeight: 'bold',
              cursor: spinning ? 'not-allowed' : 'pointer',
              boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
              transition: 'all 0.2s',
              zIndex: 5
            }}
            onMouseEnter={(e) => {
              if (!spinning) {
                e.currentTarget.style.transform = 'scale(1.1)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.4)';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.3)';
            }}
          >
            {spinning ? '...' : 'SPIN'}
          </button>
        </div>
      </div>

      {/* Selected Game Display */}
      {selectedGame && !spinning && (
        <div style={{
          padding: '1.5rem 2rem',
          backgroundColor: selectedGame.color,
          borderRadius: '1rem',
          boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
          animation: 'bounce 0.5s ease-in-out',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>
            {selectedGame.emoji}
          </div>
          <div style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: 'white',
            textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
          }}>
            {selectedGame.name}
          </div>
          <div style={{
            fontSize: '0.875rem',
            color: 'rgba(255,255,255,0.9)',
            marginTop: '0.5rem'
          }}>
            Get ready to play!
          </div>
        </div>
      )}

      <style>
        {`
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
          }
        `}
      </style>
    </div>
  );
}
