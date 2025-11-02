// src/games/GameLauncher.jsx
// This component manages the entire game flow from wheel → game → results → submission

import { useState, useEffect } from 'react';
import GameWheel from './GameWheel';
import GameContainer from './GameContainer';
import { gameAPI } from '../utils/apiService';

export default function GameLauncher({ 
  userId, 
  productId = null, 
  feedbackId = null,
  reviewData = null,
  onClose 
}) {
  const [gamePhase, setGamePhase] = useState('wheel'); // 'wheel', 'playing', 'submitting', 'complete'
  const [selectedGame, setSelectedGame] = useState(null);
  const [difficulty, setDifficulty] = useState('beginner');
  const [gameResult, setGameResult] = useState(null);
  const [submission, setSubmission] = useState(null);
  const [error, setError] = useState(null);
  const [remainingGames, setRemainingGames] = useState(5);

  // Check remaining games on mount
  useEffect(() => {
    checkRemainingGames();
  }, [userId]);

  const checkRemainingGames = async () => {
    try {
      const response = await gameAPI.canPlayGame(userId);
      if (response.success) {
        setRemainingGames(response.data.remainingGames);
        
        // If no games remaining, show error
        if (!response.data.canPlay) {
          setError('Daily game limit reached (5 games per day). Come back tomorrow!');
          setTimeout(() => onClose(), 3000);
        }
      }
    } catch (err) {
      console.error('Error checking game limit:', err);
    }
  };

  const handleGameSelected = (gameType) => {
    setSelectedGame(gameType);
    setGamePhase('playing');
  };

  const handleGameComplete = async (result) => {
    console.log('🎮 Game completed:', result);
    setGameResult(result);
    setGamePhase('submitting');

    // Submit game result to backend
    try {
      const gameData = {
        userId,
        gameType: selectedGame,
        score: result.score || 0,
        passed: result.passed || false,
        duration: 30 - (result.timeLeft || 0),
        isRetry: false
      };

      // Add productId and feedbackId if this is a review-based game
      if (productId) gameData.productId = productId;
      if (feedbackId) gameData.feedbackId = feedbackId;

      console.log('📤 Submitting game result:', gameData);

      const response = await gameAPI.submitGame(gameData);
      
      console.log('✅ Game submission response:', response);

      if (response.success) {
        setSubmission(response.data);
        setGamePhase('complete');
        
        // Update remaining games
        setRemainingGames(response.data.remainingGames || 0);
      } else {
        throw new Error(response.error || 'Failed to submit game');
      }
    } catch (err) {
      console.error('❌ Error submitting game:', err);
      setError('Failed to save game result. Please try again.');
      setGamePhase('complete');
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 9999,
      padding: '1rem',
      overflow: 'auto'
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '1.5rem',
        maxWidth: '800px',
        width: '100%',
        maxHeight: '90vh',
        overflow: 'auto',
        position: 'relative',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)'
      }}>
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            background: 'rgba(255, 255, 255, 0.9)',
            border: '2px solid #E5E7EB',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            fontSize: '1.5rem',
            color: '#374151',
            zIndex: 10,
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#EF4444';
            e.currentTarget.style.color = 'white';
            e.currentTarget.style.transform = 'scale(1.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.9)';
            e.currentTarget.style.color = '#374151';
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          ×
        </button>

        {/* Games Remaining Badge */}
        <div style={{
          position: 'absolute',
          top: '1rem',
          left: '1rem',
          background: remainingGames > 0 ? '#10B981' : '#EF4444',
          color: 'white',
          padding: '0.5rem 1rem',
          borderRadius: '1rem',
          fontSize: '0.875rem',
          fontWeight: '700',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
          zIndex: 10
        }}>
          🎮 {remainingGames} Games Left Today
        </div>

        {/* Game Phases */}
        <div style={{ padding: '3rem 2rem 2rem' }}>
          {/* Phase 1: Wheel Selection */}
          {gamePhase === 'wheel' && (
            <GameWheel onGameSelected={handleGameSelected} />
          )}

          {/* Phase 2: Playing Game */}
          {gamePhase === 'playing' && (
            <GameContainer
              gameType={selectedGame}
              difficulty={difficulty}
              onGameComplete={handleGameComplete}
              productId={productId}
              userId={userId}
              reviewData={reviewData}
            />
          )}

          {/* Phase 3: Submitting */}
          {gamePhase === 'submitting' && (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '300px',
              gap: '1rem'
            }}>
              <div style={{
                width: '80px',
                height: '80px',
                border: '6px solid #E5E7EB',
                borderTop: '6px solid #10B981',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }} />
              <p style={{
                fontSize: '1.2rem',
                fontWeight: '600',
                color: '#374151'
              }}>
                Saving your result...
              </p>
            </div>
          )}

          {/* Phase 4: Results */}
          {gamePhase === 'complete' && (
            <div style={{
              textAlign: 'center',
              padding: '2rem'
            }}>
              {error ? (
                // Error State
                <div>
                  <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>❌</div>
                  <h2 style={{ color: '#EF4444', marginBottom: '1rem' }}>
                    Oops!
                  </h2>
                  <p style={{ color: '#6B7280', marginBottom: '2rem' }}>
                    {error}
                  </p>
                  <button
                    onClick={onClose}
                    style={{
                      padding: '1rem 2rem',
                      background: '#374151',
                      color: 'white',
                      border: 'none',
                      borderRadius: '0.5rem',
                      fontSize: '1rem',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    Close
                  </button>
                </div>
              ) : submission ? (
                // Success State
                <div>
                  <div style={{ 
                    fontSize: '5rem', 
                    marginBottom: '1rem',
                    animation: 'bounceIn 0.6s'
                  }}>
                    {gameResult.passed ? '🎉' : '😔'}
                  </div>
                  
                  <h2 style={{
                    fontSize: '2.5rem',
                    fontWeight: '900',
                    color: gameResult.passed ? '#10B981' : '#EF4444',
                    marginBottom: '0.5rem'
                  }}>
                    {gameResult.passed ? 'VICTORY!' : 'TRY AGAIN!'}
                  </h2>

                  <p style={{
                    fontSize: '1.2rem',
                    color: '#6B7280',
                    marginBottom: '2rem'
                  }}>
                    Score: {gameResult.score}
                  </p>

                  {/* Points Earned */}
                  {submission.pointsEarned > 0 && (
                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      background: 'linear-gradient(135deg, #DCFCE7 0%, #BBF7D0 100%)',
                      border: '2px solid #10B981',
                      borderRadius: '2rem',
                      padding: '1rem 2rem',
                      margin: '1rem 0',
                      animation: 'slideUp 0.5s'
                    }}>
                      <span style={{ fontSize: '2rem' }}>✨</span>
                      <span style={{
                        fontSize: '1.5rem',
                        fontWeight: '900',
                        color: '#047857'
                      }}>
                        +{submission.pointsEarned} Points!
                      </span>
                    </div>
                  )}

                  {/* New Badges */}
                  {submission.newBadges && submission.newBadges.length > 0 && (
                    <div style={{
                      background: '#FEF3C7',
                      border: '2px solid #F59E0B',
                      borderRadius: '1rem',
                      padding: '1.5rem',
                      marginTop: '1.5rem'
                    }}>
                      <p style={{
                        fontSize: '1.2rem',
                        fontWeight: '700',
                        color: '#92400E',
                        marginBottom: '1rem'
                      }}>
                        🎖️ New Badge Unlocked!
                      </p>
                      {submission.newBadges.map((badge, idx) => (
                        <div key={idx} style={{
                          fontSize: '1rem',
                          color: '#78350F',
                          fontWeight: '600'
                        }}>
                          {badge}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Stats Summary */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, 1fr)',
                    gap: '1rem',
                    margin: '2rem 0',
                    padding: '1.5rem',
                    background: 'rgba(0, 0, 0, 0.05)',
                    borderRadius: '1rem'
                  }}>
                    <div>
                      <div style={{ fontSize: '0.875rem', color: '#6B7280' }}>
                        Total Wins
                      </div>
                      <div style={{ fontSize: '1.5rem', fontWeight: '900', color: '#10B981' }}>
                        {submission.totalWins}
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.875rem', color: '#6B7280' }}>
                        Win Streak
                      </div>
                      <div style={{ fontSize: '1.5rem', fontWeight: '900', color: '#F59E0B' }}>
                        {submission.winStreak}
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.875rem', color: '#6B7280' }}>
                        Total Points
                      </div>
                      <div style={{ fontSize: '1.5rem', fontWeight: '900', color: '#8B5CF6' }}>
                        {submission.totalPoints}
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.875rem', color: '#6B7280' }}>
                        Games Today
                      </div>
                      <div style={{ fontSize: '1.5rem', fontWeight: '900', color: '#EF4444' }}>
                        {5 - remainingGames}/5
                      </div>
                    </div>
                  </div>

                  {/* Can Retry */}
                  {submission.canRetry && (
                    <p style={{
                      fontSize: '0.875rem',
                      color: '#F59E0B',
                      fontWeight: '600',
                      marginBottom: '1rem'
                    }}>
                      💡 You can retry once for half points!
                    </p>
                  )}

                  <button
                    onClick={() => {
                      onClose();
                      window.location.reload();
                    }}
                    style={{
                      padding: '1rem 2rem',
                      background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '0.75rem',
                      fontSize: '1.1rem',
                      fontWeight: '700',
                      cursor: 'pointer',
                      boxShadow: '0 4px 12px rgba(16, 185, 129, 0.4)',
                      transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 6px 16px rgba(16, 185, 129, 0.5)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 4px 12px rgba(16, 185, 129, 0.4)';
                    }}
                  >
                    Continue
                  </button>
                </div>
              ) : null}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes bounceIn {
          0% { transform: scale(0); opacity: 0; }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes slideUp {
          0% { transform: translateY(20px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}