import { useState, useEffect } from 'react';
import MemoryMatch from './MemoryMatch';
import BeanCatcher from './BeanCatcher';
import QuickQuiz from './QuickQuiz';
import GameResults from './GameResults';

export default function GameContainer({ 
  gameType, 
  difficulty, 
  onGameComplete,
  productId,
  userId,
  reviewData
}) {
  const [timeLeft, setTimeLeft] = useState(30);
  const [gameStarted, setGameStarted] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [gameEnded, setGameEnded] = useState(false);
  const [gameResult, setGameResult] = useState(null);

  // Countdown before game starts
  useEffect(() => {
    if (!gameStarted && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0 && !gameStarted) {
      setGameStarted(true);
    }
  }, [countdown, gameStarted]);

  // Game timer
  useEffect(() => {
    if (gameStarted && !gameEnded && timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !gameEnded) {
      handleGameEnd({ score: 0, passed: false, timeOut: true });
    }
  }, [gameStarted, timeLeft, gameEnded]);

  const handleGameEnd = (result) => {
    setGameEnded(true);
    setGameResult({
      ...result,
      timeLeft,
      totalTime: 30
    });
  };

  const renderGame = () => {
    switch (gameType) {
      case 'memory':
        return (
          <MemoryMatch
            difficulty={difficulty}
            onComplete={handleGameEnd}
            timeLeft={timeLeft}
          />
        );
      case 'bean-catcher':
        return (
          <BeanCatcher
            difficulty={difficulty}
            onComplete={handleGameEnd}
            timeLeft={timeLeft}
          />
        );
      case 'quiz':
        return (
          <QuickQuiz
            difficulty={difficulty}
            productId={productId}
            userId={userId}
            reviewData={reviewData}
            onComplete={handleGameEnd}
            timeLeft={timeLeft}
          />
        );
      default:
        return <div>Game not found</div>;
    }
  };

  if (gameEnded && gameResult) {
    return (
      <GameResults
        gameType={gameType}
        result={gameResult}
        onComplete={() => onGameComplete(gameResult)}
      />
    );
  }

  return (
    <div style={{
      padding: '2rem',
      minHeight: '500px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      {/* Countdown */}
      {!gameStarted && countdown > 0 && (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '400px'
        }}>
          <div style={{
            fontSize: '8rem',
            fontWeight: 'bold',
            color: '#D97706',
            animation: 'pulse 1s ease-in-out',
            textShadow: '4px 4px 8px rgba(0,0,0,0.2)'
          }}>
            {countdown}
          </div>
          <div style={{
            fontSize: '1.5rem',
            color: '#6B7280',
            marginTop: '1rem'
          }}>
            Get Ready!
          </div>
        </div>
      )}

      {/* Game Timer */}
      {gameStarted && (
        <div style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          backgroundColor: timeLeft <= 5 ? '#EF4444' : '#D97706',
          color: 'white',
          padding: '1rem 1.5rem',
          borderRadius: '0.5rem',
          fontSize: '1.5rem',
          fontWeight: 'bold',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          zIndex: 1000,
          animation: timeLeft <= 5 ? 'shake 0.5s infinite' : 'none'
        }}>
          ⏱️ {timeLeft}s
        </div>
      )}

      {/* Game Content */}
      {gameStarted && renderGame()}

      <style>
        {`
          @keyframes pulse {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.2); opacity: 0.8; }
          }
          
          @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
          }
        `}
      </style>
    </div>
  );
}

