import { Zap, Star, Trophy, Crown, Coffee, Gamepad2, Gift } from 'lucide-react';
import StatCard from './cards/StatCard';
import MissionCard from './cards/MissionCard';
import ActionCard from './cards/ActionCard';

const PassportOverview = ({ gameStats, setActiveTab, onPlayGames }) => {
  // ✅ FIXED: Use unified points system
  const lifetimePoints = gameStats.points?.lifetime || 0;
  const totalPoints = gameStats.points?.total || 0;
  const reviewPoints = gameStats.points?.fromReviews || 0;
  const gamePoints = gameStats.points?.fromGames || 0;
  const missionPoints = gameStats.points?.fromMissions || 0;
  
  const totalReviews = gameStats.reviewStats?.totalReviews || 0;
  const totalWins = gameStats.gameStats?.totalGamesWon || 0;
  const rank = gameStats.rank || { name: 'Coffee Newbie', icon: '🌱', level: 1, color: '#9CA3AF' };

  // Game stats
  const gamesPlayedToday = gameStats.gameStats?.gamesPlayedToday || 0;
  const remainingGames = Math.max(0, 5 - gamesPlayedToday);
  const canPlay = remainingGames > 0;
  const winStreak = gameStats.gameStats?.winStreak || 0;

  // ✅ Calculate next badge progress
  const badgeTiers = [
    { points: 100, name: 'Bronze', icon: '🥉', discount: 5 },
    { points: 300, name: 'Silver', icon: '🥈', discount: 10 },
    { points: 600, name: 'Gold', icon: '🥇', discount: 15 },
    { points: 1000, name: 'Platinum', icon: '💎', discount: 20 },
    { points: 2000, name: 'Ultimate', icon: '👑', discount: 30 }
  ];

  // Find next badge to unlock
  let nextBadge = null;
  for (const tier of badgeTiers) {
    if (lifetimePoints < tier.points) {
      nextBadge = {
        ...tier,
        progress: lifetimePoints,
        remaining: tier.points - lifetimePoints,
        percentage: Math.min((lifetimePoints / tier.points) * 100, 100)
      };
      break;
    }
  }

  return (
    <div>
      {/* 🆕 PLAY & EARN GAMES CARD - Featured at the top */}
      <div style={{
        background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
        borderRadius: '2rem',
        padding: '2.5rem',
        marginBottom: '2.5rem',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 10px 40px rgba(16, 185, 129, 0.4)',
        border: '3px solid rgba(255, 255, 255, 0.2)'
      }}>
        {/* Animated background effect */}
        <div style={{
          position: 'absolute',
          top: '-50%',
          right: '-10%',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%)',
          borderRadius: '50%',
          animation: 'float 4s ease-in-out infinite'
        }} />
        
        <div style={{
          position: 'relative',
          zIndex: 1,
          display: 'grid',
          gridTemplateColumns: window.innerWidth > 768 ? '1fr 1fr' : '1fr',
          gap: '2rem',
          alignItems: 'center'
        }}>
          {/* Left side - Info */}
          <div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.75rem',
              background: 'rgba(255, 255, 255, 0.2)',
              padding: '0.5rem 1rem',
              borderRadius: '1rem',
              marginBottom: '1rem',
              backdropFilter: 'blur(10px)'
            }}>
              <Gamepad2 size={24} color="white" />
              <span style={{
                color: 'white',
                fontWeight: '800',
                fontSize: '0.9rem',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>
                Daily Challenge
              </span>
            </div>

            <h2 style={{
              color: 'white',
              fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
              fontWeight: '900',
              margin: '0 0 0.75rem 0',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
            }}>
              🎮 Play & Earn Points!
            </h2>
            
            <p style={{
              color: 'rgba(255, 255, 255, 0.95)',
              fontSize: '1.1rem',
              margin: '0 0 1.5rem 0',
              fontWeight: '600',
              lineHeight: '1.6'
            }}>
              Win games to earn bonus points and unlock exclusive discount badges. The more you play, the more you save!
            </p>

            {/* Stats row */}
            <div style={{
              display: 'flex',
              gap: '1.5rem',
              marginBottom: '1.5rem',
              flexWrap: 'wrap'
            }}>
              <div style={{
                background: 'rgba(255, 255, 255, 0.15)',
                padding: '0.75rem 1.25rem',
                borderRadius: '1rem',
                backdropFilter: 'blur(10px)',
                border: '2px solid rgba(255, 255, 255, 0.2)'
              }}>
                <div style={{ color: 'white', fontSize: '1.8rem', fontWeight: '900', marginBottom: '0.25rem' }}>
                  {remainingGames}/5
                </div>
                <div style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase' }}>
                  Games Left
                </div>
              </div>

              {winStreak > 0 && (
                <div style={{
                  background: 'rgba(255, 215, 0, 0.2)',
                  padding: '0.75rem 1.25rem',
                  borderRadius: '1rem',
                  backdropFilter: 'blur(10px)',
                  border: '2px solid rgba(255, 215, 0, 0.3)'
                }}>
                  <div style={{ color: '#FFD700', fontSize: '1.8rem', fontWeight: '900', marginBottom: '0.25rem' }}>
                    🔥 {winStreak}
                  </div>
                  <div style={{ color: 'white', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase' }}>
                    Win Streak
                  </div>
                </div>
              )}

              {gamePoints > 0 && (
                <div style={{
                  background: 'rgba(255, 255, 255, 0.15)',
                  padding: '0.75rem 1.25rem',
                  borderRadius: '1rem',
                  backdropFilter: 'blur(10px)',
                  border: '2px solid rgba(255, 255, 255, 0.2)'
                }}>
                  <div style={{ color: 'white', fontSize: '1.8rem', fontWeight: '900', marginBottom: '0.25rem' }}>
                    +{gamePoints}
                  </div>
                  <div style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase' }}>
                    Points Earned
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={onPlayGames}
              disabled={!canPlay}
              style={{
                background: canPlay 
                  ? 'linear-gradient(135deg, #FBBF24 0%, #F59E0B 100%)'
                  : 'rgba(255, 255, 255, 0.2)',
                color: canPlay ? '#78350F' : 'rgba(255, 255, 255, 0.5)',
                padding: '1.25rem 2.5rem',
                borderRadius: '1.25rem',
                border: canPlay ? '3px solid rgba(255, 255, 255, 0.3)' : '3px solid rgba(255, 255, 255, 0.1)',
                fontSize: '1.2rem',
                fontWeight: '900',
                cursor: canPlay ? 'pointer' : 'not-allowed',
                transition: 'all 0.3s',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                boxShadow: canPlay 
                  ? '0 8px 24px rgba(251, 191, 36, 0.4)'
                  : 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem',
                opacity: canPlay ? 1 : 0.6
              }}
              onMouseEnter={(e) => {
                if (canPlay) {
                  e.currentTarget.style.transform = 'translateY(-3px) scale(1.02)';
                  e.currentTarget.style.boxShadow = '0 12px 32px rgba(251, 191, 36, 0.5)';
                }
              }}
              onMouseLeave={(e) => {
                if (canPlay) {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(251, 191, 36, 0.4)';
                }
              }}
            >
              <span style={{ fontSize: '1.5rem' }}>🎮</span>
              <span>{canPlay ? 'PLAY NOW' : 'DAILY LIMIT REACHED'}</span>
            </button>

            {!canPlay && (
              <p style={{
                color: 'rgba(255, 255, 255, 0.8)',
                fontSize: '0.9rem',
                margin: '1rem 0 0 0',
                fontWeight: '600'
              }}>
                ⏰ Come back tomorrow for more games!
              </p>
            )}
          </div>

          {/* Right side - Game preview */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1rem'
          }}>
            <GamePreviewCard icon="🎴" name="Memory" color="#FF6B6B" />
            <GamePreviewCard icon="🫘" name="Bean Catch" color="#4ECDC4" />
            <GamePreviewCard icon="🧠" name="Quiz" color="#FFE66D" />
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2.5rem'
      }}>
        <StatCard
          icon={<Zap size={32} color="#FCD34D" fill="#FCD34D" />}
          label="Lifetime Points"
          value={lifetimePoints.toLocaleString()}
          color="#FCD34D"
          detail={`${reviewPoints} reviews + ${gamePoints} games`}
        />
        <StatCard
          icon={<Star size={32} color="#FF6B35" fill="#FF6B35" />}
          label="Reviews"
          value={totalReviews}
          color="#FF6B35"
          detail={`+${reviewPoints} points earned`}
        />
        <StatCard
          icon={<Trophy size={32} color="#10B981" />}
          label="Game Wins"
          value={totalWins}
          color="#10B981"
          detail={`+${gamePoints} points earned`}
        />
        <StatCard
          icon={<Crown size={32} color="#8B5CF6" />}
          label="Rank Level"
          value={rank.level}
          color="#8B5CF6"
          detail={rank.name}
        />
      </div>

      {/* ✅ Next Badge Progress */}
      {nextBadge && (
        <div style={{
          background: 'linear-gradient(135deg, rgba(252, 211, 77, 0.15) 0%, rgba(252, 211, 77, 0.05) 100%)',
          borderRadius: '1.5rem',
          padding: '2rem',
          border: '2px solid rgba(252, 211, 77, 0.3)',
          marginBottom: '2rem'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1rem',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ fontSize: '3rem' }}>{nextBadge.icon}</span>
              <div>
                <h3 style={{
                  color: '#FCD34D',
                  fontSize: '1.5rem',
                  fontWeight: '800',
                  margin: 0,
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  Next: {nextBadge.name} Badge
                </h3>
                <p style={{
                  color: '#9CA3AF',
                  fontSize: '0.9rem',
                  margin: '0.25rem 0 0 0',
                  fontWeight: '600'
                }}>
                  {nextBadge.remaining.toLocaleString()} more points to unlock {nextBadge.discount}% OFF voucher
                </p>
              </div>
            </div>
            <button
              onClick={() => setActiveTab('rewards')}
              style={{
                background: 'linear-gradient(135deg, #FCD34D 0%, #F59E0B 100%)',
                color: '#78350F',
                border: 'none',
                padding: '0.75rem 1.5rem',
                borderRadius: '0.75rem',
                fontWeight: '800',
                cursor: 'pointer',
                fontSize: '0.9rem',
                transition: 'all 0.2s',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                boxShadow: '0 4px 12px rgba(252, 211, 77, 0.3)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(252, 211, 77, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(252, 211, 77, 0.3)';
              }}
            >
              View Rewards
            </button>
          </div>
          
          {/* Progress Bar */}
          <div style={{
            width: '100%',
            height: '12px',
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '1rem',
            overflow: 'hidden',
            border: '2px solid rgba(252, 211, 77, 0.2)'
          }}>
            <div style={{
              width: `${nextBadge.percentage}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #FCD34D 0%, #F59E0B 100%)',
              borderRadius: '1rem',
              transition: 'width 0.5s ease',
              boxShadow: '0 0 10px rgba(252, 211, 77, 0.5)'
            }} />
          </div>
          
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: '0.5rem'
          }}>
            <span style={{ color: '#9CA3AF', fontSize: '0.85rem', fontWeight: '600' }}>
              {nextBadge.progress.toLocaleString()} points
            </span>
            <span style={{ color: '#FCD34D', fontSize: '0.85rem', fontWeight: '700' }}>
              {nextBadge.points.toLocaleString()} points
            </span>
          </div>
        </div>
      )}

      {/* Active Missions Preview */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(255, 107, 53, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
        borderRadius: '1.5rem',
        padding: '2rem',
        border: '2px solid rgba(255, 107, 53, 0.2)',
        marginBottom: '2rem'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '1.5rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <h3 style={{
            color: 'white',
            fontSize: '1.5rem',
            fontWeight: '800',
            margin: 0,
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            🎯 ACTIVE MISSIONS
          </h3>
          <button
            onClick={() => setActiveTab('missions')}
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              color: 'white',
              border: '2px solid rgba(255, 255, 255, 0.2)',
              padding: '0.6rem 1.2rem',
              borderRadius: '0.75rem',
              fontWeight: '700',
              cursor: 'pointer',
              fontSize: '0.9rem',
              transition: 'all 0.2s',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
              e.currentTarget.style.transform = 'translateX(5px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
              e.currentTarget.style.transform = 'translateX(0)';
            }}
          >
            View All →
          </button>
        </div>
        
        <MissionCard
          title="Daily Coffee Explorer"
          description="Review 1 product today"
          progress={totalReviews > 0 ? 1 : 0}
          required={1}
          reward="20 points"
          color="#FF6B35"
        />
      </div>

      {/* Quick Actions */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1.5rem'
      }}>
        <ActionCard
          icon={<Coffee size={32} />}
          title="Review Products"
          description="Earn 20 points per review"
          color="#FF6B35"
          onClick={() => window.location.href = '#menu'}
        />
        <ActionCard
          icon={<Gamepad2 size={32} />}
          title="View Game Stats"
          description="Check your performance"
          color="#10B981"
          onClick={() => setActiveTab('games')}
        />
        <ActionCard
          icon={<Gift size={32} />}
          title="Claim Rewards"
          description="Use points for discounts"
          color="#8B5CF6"
          onClick={() => setActiveTab('rewards')}
        />
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
      `}</style>
    </div>
  );
};

const GamePreviewCard = ({ icon, name, color }) => {
  return (
    <div style={{
      background: 'rgba(255, 255, 255, 0.15)',
      backdropFilter: 'blur(10px)',
      borderRadius: '1rem',
      padding: '1.25rem 0.75rem',
      textAlign: 'center',
      border: '2px solid rgba(255, 255, 255, 0.2)',
      transition: 'all 0.3s'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-5px) scale(1.05)';
      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0) scale(1)';
      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
    }}
    >
      <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
        {icon}
      </div>
      <div style={{
        color: 'white',
        fontSize: '0.85rem',
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: '0.5px'
      }}>
        {name}
      </div>
    </div>
  );
};

export default PassportOverview;