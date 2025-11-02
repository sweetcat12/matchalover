import { useState, useEffect } from 'react';
import GameWheel from '../games/GameWheel';
import GameContainer from '../games/GameContainer';

const GAME_API_URL = 'http://localhost:5001/api/games';

export default function GameHub({ currentUser, onClose }) {
  const [gamePhase, setGamePhase] = useState('hub');
  const [selectedGame, setSelectedGame] = useState(null);
  const [gameResult, setGameResult] = useState(null);
  const [userStats, setUserStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [remainingGames, setRemainingGames] = useState(5);

  // Fetch stats on mount
  useEffect(() => {
    fetchUserStats();
  }, []);

  // ✅ REMOVED: Don't auto-refresh when returning to hub
  // This was causing the display to show stale data

  const fetchUserStats = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${GAME_API_URL}/stats/${currentUser.id}`);
      const result = await response.json();
      
      console.log('✅ Fetched user stats:', result);
      
      if (result.success) {
        setUserStats(result.data);
        const remaining = result.data.remainingGamesToday ?? 5;
        setRemainingGames(remaining);
        console.log('🎮 Remaining games:', remaining);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePlayClick = () => {
    if (remainingGames > 0) {
      setGamePhase('wheel');
    } else {
      console.warn('❌ No games remaining today');
    }
  };

  const handleGameSelected = (gameType) => {
    if (remainingGames <= 0) {
      console.error('❌ Cannot start game: No games remaining');
      setGamePhase('hub');
      return;
    }
    
    setSelectedGame(gameType);
    setGamePhase('playing');
  };

  const handleGameComplete = async (result) => {
    setGameResult(result);
    
    try {
      const response = await fetch(`${GAME_API_URL}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: currentUser.id,
          gameType: selectedGame,
          score: result.score,
          passed: result.passed,
          duration: 30 - (result.timeLeft || 0),
          isRetry: false
        })
      });

      const data = await response.json();
      
      console.log('🎮 Game submission response:', data);
      
      if (data.success) {
        setGameResult({
          ...result,
          pointsEarned: data.data.pointsEarned,
          totalPoints: data.data.totalPoints,
          newBadges: data.data.newBadges || []
        });
        
        // ✅ Update remaining games from server response
        const newRemaining = data.data.remainingGames;
        setRemainingGames(newRemaining);
        console.log('🎮 Updated remaining games:', newRemaining);
        
        // ✅ Update userStats state to reflect new values
        if (userStats) {
          setUserStats({
            ...userStats,
            gameStats: {
              ...userStats.gameStats,
              totalGamesWon: data.data.totalWins,
              totalGamePoints: data.data.totalPoints,
              winStreak: data.data.winStreak,
              gamesPlayedToday: data.data.gamesPlayedToday
            },
            points: {
              ...userStats.points,
              total: data.data.totalPoints
            }
          });
        }
      }
    } catch (error) {
      console.error('Error submitting game:', error);
    }
    
    setGamePhase('result');
  };

  const handlePlayAgain = () => {
    if (remainingGames > 0) {
      setGamePhase('wheel');
      setSelectedGame(null);
      setGameResult(null);
    } else {
      console.warn('❌ No more games today');
      setGamePhase('hub');
      setSelectedGame(null);
      setGameResult(null);
    }
  };

  const handleBackToHub = () => {
    setGamePhase('hub');
    setSelectedGame(null);
    setGameResult(null);
    // ✅ Don't refetch - use existing state values
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget && gamePhase === 'hub') {
      onClose();
    }
  };

  if (loading && gamePhase === 'hub') {
    return (
      <div className="modal-overlay">
        <div className="modal-content" style={{ textAlign: 'center', padding: '3rem' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⏳</div>
          <p>Loading game hub...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-content" style={{
        maxWidth: gamePhase !== 'hub' ? '800px' : '700px',
        maxHeight: '90vh',
        overflowY: 'auto'
      }}>
        {/* HUB SCREEN */}
        {gamePhase === 'hub' && (
          <>
            <div className="modal-header">
              <h2>🎮 Play & Earn</h2>
              <button className="close-btn" onClick={onClose}>&times;</button>
            </div>

            <div style={{ padding: '2rem' }}>
              {/* Daily Limit Banner */}
              <div style={{
                backgroundColor: remainingGames > 0 ? '#DBEAFE' : '#FEE2E2',
                borderRadius: '0.75rem',
                padding: '1.5rem',
                marginBottom: '2rem',
                border: `2px solid ${remainingGames > 0 ? '#3B82F6' : '#EF4444'}`,
                textAlign: 'center'
              }}>
                <div style={{
                  fontSize: '3rem',
                  marginBottom: '0.5rem'
                }}>
                  {remainingGames > 0 ? '🎯' : '⏰'}
                </div>
                <div style={{
                  fontSize: '1.5rem',
                  fontWeight: 'bold',
                  color: remainingGames > 0 ? '#1E40AF' : '#991B1B',
                  marginBottom: '0.5rem'
                }}>
                  {remainingGames} / 5 Games Left Today
                </div>
                <p style={{
                  fontSize: '0.95rem',
                  color: remainingGames > 0 ? '#1E3A8A' : '#7F1D1D',
                  margin: 0
                }}>
                  {remainingGames > 0 
                    ? 'Play games to earn discount codes! Win more, unlock bigger rewards!'
                    : 'Come back tomorrow for 5 new games! Check your Passport for earned badges.'}
                </p>
              </div>

              {/* User Stats */}
              {userStats && (
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                  gap: '1rem',
                  marginBottom: '2rem'
                }}>
                  <StatBox
                    icon="🏆"
                    label="Total Wins"
                    value={userStats.gameStats?.totalGamesWon || 0}
                    color="#10B981"
                  />
                  <StatBox
                    icon="⭐"
                    label="Total Points"
                    value={userStats.gameStats?.totalGamePoints || 0}
                    color="#F59E0B"
                  />
                  <StatBox
                    icon="🔥"
                    label="Win Streak"
                    value={userStats.gameStats?.winStreak || 0}
                    color="#EF4444"
                  />
                  <StatBox
                    icon="💎"
                    label="Badges"
                    value={userStats.badges?.length || 0}
                    color="#8B5CF6"
                  />
                </div>
              )}

              {/* Available Games Info */}
              <div style={{
                backgroundColor: 'white',
                borderRadius: '0.75rem',
                padding: '1.5rem',
                marginBottom: '2rem',
                border: '2px solid #E5E7EB'
              }}>
                <h3 style={{
                  fontSize: '1.2rem',
                  fontWeight: 'bold',
                  color: '#1F2937',
                  marginBottom: '1rem'
                }}>
                  Available Games
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <GameInfo
                    icon="🎴"
                    name="Memory Match"
                    description="Match coffee-themed cards"
                    difficulty="Easy"
                  />
                  <GameInfo
                    icon="🫘"
                    name="Bean Catcher"
                    description="Catch falling coffee beans"
                    difficulty="Medium"
                  />
                  <GameInfo
                    icon="🧠"
                    name="Coffee Quiz"
                    description="Test your coffee knowledge"
                    difficulty="Hard"
                  />
                </div>
              </div>

              {/* Reward Tiers */}
              <div style={{
                backgroundColor: '#FEF3C7',
                borderRadius: '0.75rem',
                padding: '1.5rem',
                marginBottom: '2rem',
                border: '2px solid #F59E0B'
              }}>
                <h3 style={{
                  fontSize: '1.2rem',
                  fontWeight: 'bold',
                  color: '#92400E',
                  marginBottom: '1rem',
                  textAlign: 'center'
                }}>
                  🏅 Unlock Discount Badges
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <RewardTier icon="🥉" name="Bronze" wins={3} discount={5} />
                  <RewardTier icon="🥈" name="Silver" wins={8} discount={10} />
                  <RewardTier icon="🥇" name="Gold" wins={15} discount={15} />
                  <RewardTier icon="💎" name="Platinum" wins={25} discount={20} />
                  <RewardTier icon="👑" name="Ultimate" wins={50} discount={30} />
                </div>
              </div>

              {/* Play Button */}
              <button
                onClick={handlePlayClick}
                disabled={remainingGames === 0}
                style={{
                  width: '100%',
                  padding: '1.25rem',
                  backgroundColor: remainingGames > 0 ? '#10B981' : '#9CA3AF',
                  color: 'white',
                  border: 'none',
                  borderRadius: '0.75rem',
                  fontSize: '1.3rem',
                  fontWeight: 'bold',
                  cursor: remainingGames > 0 ? 'pointer' : 'not-allowed',
                  boxShadow: remainingGames > 0 ? '0 4px 12px rgba(16, 185, 129, 0.3)' : 'none',
                  transition: 'all 0.2s',
                  opacity: remainingGames > 0 ? 1 : 0.6
                }}
                onMouseOver={(e) => {
                  if (remainingGames > 0) {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 6px 20px rgba(16, 185, 129, 0.4)';
                  }
                }}
                onMouseOut={(e) => {
                  if (remainingGames > 0) {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(16, 185, 129, 0.3)';
                  }
                }}
              >
                {remainingGames > 0 ? '🎮 Start Playing!' : '❌ Out of Games Today'}
              </button>

              {remainingGames === 0 && (
                <p style={{
                  textAlign: 'center',
                  fontSize: '0.875rem',
                  color: '#6B7280',
                  marginTop: '1rem'
                }}>
                  Resets daily at midnight. Check your Passport for earned rewards!
                </p>
              )}
            </div>
          </>
        )}

        {/* GAME WHEEL */}
        {gamePhase === 'wheel' && remainingGames > 0 && (
          <GameWheel onGameSelected={handleGameSelected} />
        )}

        {/* Error if wheel with 0 games */}
        {gamePhase === 'wheel' && remainingGames === 0 && (
          <div style={{ padding: '3rem 2rem', textAlign: 'center' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>⏰</div>
            <h2 style={{ fontSize: '1.5rem', color: '#991B1B', marginBottom: '1rem' }}>
              No Games Remaining
            </h2>
            <p style={{ color: '#6B7280', marginBottom: '2rem' }}>
              You've used all 5 games for today. Come back tomorrow!
            </p>
            <button
              onClick={handleBackToHub}
              style={{
                padding: '1rem 2rem',
                backgroundColor: '#D97706',
                color: 'white',
                border: 'none',
                borderRadius: '0.5rem',
                fontSize: '1.1rem',
                fontWeight: '700',
                cursor: 'pointer'
              }}
            >
              Back to Hub
            </button>
          </div>
        )}

        {/* PLAYING GAME */}
        {gamePhase === 'playing' && remainingGames > 0 && (
          <GameContainer
            gameType={selectedGame}
            difficulty="beginner"
            onGameComplete={handleGameComplete}
            userId={currentUser.id}
          />
        )}

        {/* Error if playing with 0 games */}
        {gamePhase === 'playing' && remainingGames === 0 && (
          <div style={{ padding: '3rem 2rem', textAlign: 'center' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>❌</div>
            <h2 style={{ fontSize: '1.5rem', color: '#991B1B', marginBottom: '1rem' }}>
              Game Cannot Start
            </h2>
            <p style={{ color: '#6B7280', marginBottom: '2rem' }}>
              You've reached your daily game limit.
            </p>
            <button
              onClick={handleBackToHub}
              style={{
                padding: '1rem 2rem',
                backgroundColor: '#D97706',
                color: 'white',
                border: 'none',
                borderRadius: '0.5rem',
                fontSize: '1.1rem',
                fontWeight: '700',
                cursor: 'pointer'
              }}
            >
              Back to Hub
            </button>
          </div>
        )}

        {/* RESULT SCREEN */}
        {gamePhase === 'result' && gameResult && (
          <div style={{ padding: '3rem 2rem', textAlign: 'center' }}>
            <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>
              {gameResult.passed ? '🎉' : '😢'}
            </div>
            <h2 style={{
              fontSize: '2rem',
              fontWeight: 'bold',
              color: gameResult.passed ? '#10B981' : '#6B7280',
              marginBottom: '1rem'
            }}>
              {gameResult.passed 
                ? `You Won! +${gameResult.pointsEarned} Points` 
                : 'Better Luck Next Time!'}
            </h2>

            {gameResult.passed && (
              <div style={{
                backgroundColor: '#D1FAE5',
                borderRadius: '1rem',
                padding: '1.5rem',
                marginBottom: '1.5rem'
              }}>
                <div style={{ fontSize: '1.1rem', color: '#065F46', marginBottom: '0.5rem' }}>
                  Total Points: <strong>{gameResult.totalPoints}</strong>
                </div>
                {gameResult.newBadges && gameResult.newBadges.length > 0 && (
                  <div style={{
                    backgroundColor: '#FEF3C7',
                    borderRadius: '0.75rem',
                    padding: '1rem',
                    marginTop: '1rem',
                    border: '2px solid #F59E0B'
                  }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
                      {gameResult.newBadges[0].icon}
                    </div>
                    <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#92400E' }}>
                      🎊 Badge Unlocked!
                    </div>
                    <div style={{ fontSize: '1rem', color: '#78350F', margin: '0.5rem 0' }}>
                      {gameResult.newBadges[0].name}
                    </div>
                    <code style={{
                      backgroundColor: 'white',
                      padding: '0.5rem 1rem',
                      borderRadius: '0.5rem',
                      fontSize: '1rem',
                      fontWeight: 'bold',
                      color: '#92400E',
                      display: 'inline-block'
                    }}>
                      {gameResult.newBadges[0].voucherCode}
                    </code>
                    <div style={{ fontSize: '0.875rem', color: '#78350F', marginTop: '0.5rem' }}>
                      {gameResult.newBadges[0].discount}% OFF
                    </div>
                  </div>
                )}
              </div>
            )}

            <div style={{
              backgroundColor: '#F3F4F6',
              borderRadius: '0.75rem',
              padding: '1rem',
              marginBottom: '1.5rem'
            }}>
              <div style={{ fontSize: '0.9rem', color: '#6B7280' }}>
                Games remaining today: <strong style={{ color: '#1F2937' }}>{remainingGames}</strong> / 5
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              {remainingGames > 0 ? (
                <>
                  <button
                    onClick={handleBackToHub}
                    style={{
                      padding: '1rem 2rem',
                      backgroundColor: '#F3F4F6',
                      color: '#374151',
                      border: '2px solid #D1D5DB',
                      borderRadius: '0.5rem',
                      fontSize: '1.1rem',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    Back to Hub
                  </button>
                  <button
                    onClick={handlePlayAgain}
                    style={{
                      padding: '1rem 2rem',
                      backgroundColor: '#10B981',
                      color: 'white',
                      border: 'none',
                      borderRadius: '0.5rem',
                      fontSize: '1.1rem',
                      fontWeight: '700',
                      cursor: 'pointer',
                      boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
                    }}
                  >
                    🎮 Play Again
                  </button>
                </>
              ) : (
                <button
                  onClick={handleBackToHub}
                  style={{
                    padding: '1rem 2.5rem',
                    backgroundColor: '#D97706',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.5rem',
                    fontSize: '1.1rem',
                    fontWeight: '700',
                    cursor: 'pointer'
                  }}
                >
                  Done
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Helper Components
function StatBox({ icon, label, value, color }) {
  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '0.5rem',
      padding: '1rem',
      textAlign: 'center',
      border: '2px solid #E5E7EB'
    }}>
      <div style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>{icon}</div>
      <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color, marginBottom: '0.25rem' }}>
        {value}
      </div>
      <div style={{ fontSize: '0.75rem', color: '#6B7280' }}>{label}</div>
    </div>
  );
}

function GameInfo({ icon, name, description, difficulty }) {
  const difficultyColors = {
    'Easy': '#10B981',
    'Medium': '#F59E0B',
    'Hard': '#EF4444'
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      padding: '0.75rem',
      backgroundColor: '#F9FAFB',
      borderRadius: '0.5rem'
    }}>
      <div style={{ fontSize: '2rem' }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: '600', color: '#1F2937', marginBottom: '0.25rem' }}>
          {name}
        </div>
        <div style={{ fontSize: '0.875rem', color: '#6B7280' }}>
          {description}
        </div>
      </div>
      <div style={{
        padding: '0.25rem 0.75rem',
        backgroundColor: difficultyColors[difficulty],
        color: 'white',
        borderRadius: '1rem',
        fontSize: '0.75rem',
        fontWeight: '600'
      }}>
        {difficulty}
      </div>
    </div>
  );
}

function RewardTier({ icon, name, wins, discount }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: 'white',
      padding: '0.75rem 1rem',
      borderRadius: '0.5rem'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <span style={{ fontSize: '1.5rem' }}>{icon}</span>
        <span style={{ fontWeight: '600', color: '#1F2937' }}>{name}</span>
      </div>
      <div style={{ textAlign: 'right' }}>
        <div style={{ fontSize: '0.875rem', fontWeight: 'bold', color: '#D97706' }}>
          {discount}% OFF
        </div>
        <div style={{ fontSize: '0.75rem', color: '#78350F' }}>
          {wins} wins
        </div>
      </div>
    </div>
  );
}