import GameStatCard from './cards/GameStatCard';

const PassportGames = ({ gameStats }) => {
  // Handle different data structures safely
  const stats = gameStats?.gameStats || {};
  
  const totalGamesPlayed = stats.totalGamesPlayed || 0;
  const totalGamesWon = stats.totalGamesWon || 0;
  const winRate = totalGamesPlayed > 0 
    ? Math.round((totalGamesWon / totalGamesPlayed) * 100) 
    : 0;

  return (
    <div>
      <h3 style={{
        color: 'white',
        fontSize: '2rem',
        fontWeight: '900',
        marginBottom: '2rem',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        textAlign: 'center'
      }}>
        🎮 GAME STATISTICS
      </h3>

      {/* Overall Stats */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1.5rem',
        marginBottom: '3rem',
        padding: '1.5rem',
        background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(16, 185, 129, 0.05) 100%)',
        borderRadius: '1.5rem',
        border: '2px solid rgba(16, 185, 129, 0.3)'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2.5rem', fontWeight: '900', color: '#10B981', marginBottom: '0.25rem' }}>
            {totalGamesPlayed}
          </div>
          <div style={{ fontSize: '0.9rem', color: '#9CA3AF', fontWeight: '700', textTransform: 'uppercase' }}>
            Games Played
          </div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2.5rem', fontWeight: '900', color: '#FCD34D', marginBottom: '0.25rem' }}>
            {totalGamesWon}
          </div>
          <div style={{ fontSize: '0.9rem', color: '#9CA3AF', fontWeight: '700', textTransform: 'uppercase' }}>
            Victories
          </div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2.5rem', fontWeight: '900', color: '#FF6B35', marginBottom: '0.25rem' }}>
            {winRate}%
          </div>
          <div style={{ fontSize: '0.9rem', color: '#9CA3AF', fontWeight: '700', textTransform: 'uppercase' }}>
            Win Rate
          </div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2.5rem', fontWeight: '900', color: '#8B5CF6', marginBottom: '0.25rem' }}>
            {stats.winStreak || 0}
          </div>
          <div style={{ fontSize: '0.9rem', color: '#9CA3AF', fontWeight: '700', textTransform: 'uppercase' }}>
            Win Streak
          </div>
        </div>
      </div>

      {/* Individual Game Stats */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2rem'
      }}>
        <GameStatCard
          icon="🎴"
          name="Memory Match"
          wins={stats.gamesWon?.memory || 0}
          highScore={stats.highScores?.memory || 0}
          color="#FF6B6B"
        />
        <GameStatCard
          icon="🫘"
          name="Bean Catcher"
          wins={stats.gamesWon?.beanCatcher || 0}
          highScore={stats.highScores?.beanCatcher || 0}
          color="#4ECDC4"
        />
        <GameStatCard
          icon="🧠"
          name="Coffee Quiz"
          wins={stats.gamesWon?.quiz || 0}
          highScore={stats.highScores?.quiz || 0}
          color="#FFE66D"
        />
      </div>

      {/* Tips & Info */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(16, 185, 129, 0.05) 100%)',
        border: '2px solid rgba(16, 185, 129, 0.3)',
        borderRadius: '1.5rem',
        padding: '2rem',
        textAlign: 'center'
      }}>
        <h4 style={{
          color: '#10B981',
          fontSize: '1.3rem',
          fontWeight: '800',
          marginBottom: '1rem',
          textTransform: 'uppercase',
          letterSpacing: '0.5px'
        }}>
          💡 PRO TIPS
        </h4>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem',
          textAlign: 'left'
        }}>
          <TipCard
            emoji="🎯"
            text="Win games to earn points and unlock discount badges!"
          />
          <TipCard
            emoji="🔥"
            text="Game difficulty increases as you win more - higher difficulty = more points!"
          />
          <TipCard
            emoji="⏰"
            text="You can play up to 5 games per day. Make each one count!"
          />
        </div>
      </div>
    </div>
  );
};

const TipCard = ({ emoji, text }) => {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      padding: '1rem',
      background: 'rgba(255, 255, 255, 0.05)',
      borderRadius: '1rem',
      border: '2px solid rgba(255, 255, 255, 0.1)'
    }}>
      <span style={{ fontSize: '2rem', flexShrink: 0 }}>
        {emoji}
      </span>
      <p style={{ 
        color: 'white', 
        fontSize: '0.95rem', 
        margin: 0,
        fontWeight: '600',
        lineHeight: '1.5'
      }}>
        {text}
      </p>
    </div>
  );
};

export default PassportGames;