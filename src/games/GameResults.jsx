import { useState, useEffect } from 'react';
import { calculateGameScore, getPerformanceMessage } from './utils/scoreCalculator';

export default function GameResults({ gameType, result, onComplete }) {
  const [showConfetti, setShowConfetti] = useState(false);
  const [scoreData, setScoreData] = useState(null);

  useEffect(() => {
    if (result.passed) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }

    // Calculate points
    const calculated = calculateGameScore(gameType, result, 0);
    setScoreData(calculated);
  }, [gameType, result]);

  const getGameIcon = () => {
    switch (gameType) {
      case 'memory': return '🎴';
      case 'bean-catcher': return '🫘';
      case 'quiz': return '🧠';
      default: return '🎮';
    }
  };

  const getGameName = () => {
    switch (gameType) {
      case 'memory': return 'Memory Match';
      case 'bean-catcher': return 'Bean Catcher';
      case 'quiz': return 'Coffee Quiz';
      default: return 'Game';
    }
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '3rem 2rem',
      minHeight: '500px',
      position: 'relative'
    }}>
      {/* Confetti Effect */}
      {showConfetti && (
        <div style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 9999
        }}>
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: `${Math.random() * 100}%`,
                top: '-10px',
                width: '10px',
                height: '10px',
                backgroundColor: ['#FF6B6B', '#4ECDC4', '#FFE66D', '#95E1D3'][Math.floor(Math.random() * 4)],
                animation: `fall ${2 + Math.random() * 2}s linear`,
                opacity: Math.random(),
                transform: `rotate(${Math.random() * 360}deg)`
              }}
            />
          ))}
        </div>
      )}

      {/* Result Icon */}
      <div style={{
        fontSize: '6rem',
        marginBottom: '1rem',
        animation: result.passed ? 'bounce 0.6s ease-in-out' : 'shake 0.5s'
      }}>
        {result.passed ? '🎉' : '😢'}
      </div>

      {/* Result Title */}
      <h2 style={{
        fontSize: '2.5rem',
        fontWeight: 'bold',
        color: result.passed ? '#10B981' : '#EF4444',
        marginBottom: '0.5rem',
        textAlign: 'center'
      }}>
        {result.passed ? 'Success!' : 'Almost There!'}
      </h2>

      {/* Performance Message */}
      {scoreData && result.passed && (
        <div style={{
          fontSize: '1.3rem',
          fontWeight: '600',
          color: '#D97706',
          marginBottom: '2rem',
          textAlign: 'center'
        }}>
          {getPerformanceMessage(scoreData.totalPoints, scoreData.bonuses)}
        </div>
      )}

      {/* Score Card */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '1rem',
        padding: '2rem',
        boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
        width: '100%',
        maxWidth: '400px',
        marginBottom: '2rem'
      }}>
        {/* Game Info */}
        <div style={{
          textAlign: 'center',
          paddingBottom: '1.5rem',
          borderBottom: '2px solid #E5E7EB',
          marginBottom: '1.5rem'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>
            {getGameIcon()}
          </div>
          <div style={{
            fontSize: '1.2rem',
            fontWeight: '600',
            color: '#1F2937'
          }}>
            {getGameName()}
          </div>
        </div>

        {/* Stats */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          {gameType === 'quiz' && (
            <StatRow
              label="Correct Answers"
              value={`${result.correctAnswers || 0}/${result.totalQuestions || 3}`}
            />
          )}
          {gameType === 'memory' && (
            <StatRow
              label="Moves"
              value={result.moves || 0}
            />
          )}
          {gameType === 'bean-catcher' && (
            <StatRow
              label="Beans Caught"
              value={result.score || 0}
            />
          )}
          <StatRow
            label="Time Left"
            value={`${result.timeLeft || 0}s`}
          />
        </div>

        {/* Points Breakdown */}
        {scoreData && result.passed && (
          <div style={{
            marginTop: '1.5rem',
            paddingTop: '1.5rem',
            borderTop: '2px solid #E5E7EB'
          }}>
            <div style={{
              fontSize: '0.875rem',
              fontWeight: '600',
              color: '#6B7280',
              marginBottom: '1rem',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              Points Earned
            </div>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem'
            }}>
              <PointsRow label="Base Points" value={scoreData.breakdown.base} />
              {scoreData.breakdown.perfect > 0 && (
                <PointsRow label="Perfect Bonus ⭐" value={scoreData.breakdown.perfect} />
              )}
              {scoreData.breakdown.speed > 0 && (
                <PointsRow label="Speed Bonus ⚡" value={scoreData.breakdown.speed} />
              )}
              {scoreData.breakdown.multiplier !== 'x1' && (
                <PointsRow label={`Streak ${scoreData.breakdown.multiplier}`} value="—" />
              )}
            </div>
            <div style={{
              marginTop: '1rem',
              padding: '1rem',
              backgroundColor: '#FEF3C7',
              borderRadius: '0.5rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <span style={{
                fontSize: '1.1rem',
                fontWeight: 'bold',
                color: '#92400E'
              }}>
                Total Points
              </span>
              <span style={{
                fontSize: '1.8rem',
                fontWeight: 'bold',
                color: '#D97706'
              }}>
                +{scoreData.totalPoints}
              </span>
            </div>
          </div>
        )}

        {/* Fail Message - REMOVED "Your review is still posted" */}
        {!result.passed && (
          <div style={{
            marginTop: '1.5rem',
            padding: '1.5rem',
            backgroundColor: '#FEF2F2',
            borderRadius: '0.75rem',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '1rem',
              color: '#DC2626',
              fontWeight: '600'
            }}>
              Try again on your next visit to earn leaderboard points!
            </div>
          </div>
        )}
      </div>

      {/* Continue Button */}
      <button
        onClick={() => onComplete(result)}
        style={{
          padding: '1rem 3rem',
          backgroundColor: '#D97706',
          color: 'white',
          border: 'none',
          borderRadius: '0.75rem',
          fontSize: '1.2rem',
          fontWeight: '600',
          cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(217, 119, 6, 0.3)',
          transition: 'all 0.2s'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 6px 16px rgba(217, 119, 6, 0.4)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(217, 119, 6, 0.3)';
        }}
      >
        Continue
      </button>

      <style>
        {`
          @keyframes fall {
            to {
              transform: translateY(100vh) rotate(360deg);
            }
          }
          
          @keyframes bounce {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.2); }
          }
          
          @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-10px); }
            75% { transform: translateX(10px); }
          }
        `}
      </style>
    </div>
  );
}

function StatRow({ label, value }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <span style={{
        fontSize: '1rem',
        color: '#6B7280'
      }}>
        {label}
      </span>
      <span style={{
        fontSize: '1.1rem',
        fontWeight: '600',
        color: '#1F2937'
      }}>
        {value}
      </span>
    </div>
  );
}

function PointsRow({ label, value }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <span style={{
        fontSize: '0.95rem',
        color: '#374151'
      }}>
        {label}
      </span>
      <span style={{
        fontSize: '1rem',
        fontWeight: '600',
        color: '#D97706'
      }}>
        {value !== '—' ? `+${value}` : value}
      </span>
    </div>
  );
}