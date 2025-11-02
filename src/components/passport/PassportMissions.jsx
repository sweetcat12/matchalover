import MissionCard from './cards/MissionCard';

const PassportMissions = ({ gameStats }) => {
  const totalReviews = gameStats.reviewStats.totalReviews || 0;
  const totalGamesWon = gameStats.gameStats.totalGamesWon || 0;
  
  // Calculate daily progress (resets daily)
  // For now, we'll show total reviews since we don't track "today's reviews" yet
  const dailyReviewProgress = Math.min(totalReviews, 1);
  
  // Calculate weekly progress (for demo, using total)
  const weeklyReviewProgress = Math.min(totalReviews, 3);
  const weeklyGameProgress = Math.min(totalGamesWon, 5);
  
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
        🎯 MISSIONS & CHALLENGES
      </h3>

      {/* Daily Missions */}
      <div style={{ marginBottom: '3rem' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          marginBottom: '1.5rem',
          padding: '1rem',
          background: 'linear-gradient(135deg, rgba(255, 107, 53, 0.2) 0%, rgba(255, 107, 53, 0.05) 100%)',
          borderRadius: '1rem',
          border: '2px solid rgba(255, 107, 53, 0.3)'
        }}>
          <span style={{ fontSize: '2rem' }}>🌅</span>
          <h4 style={{ 
            color: '#FF6B35', 
            fontSize: '1.5rem', 
            margin: 0, 
            fontWeight: '800',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            DAILY MISSIONS
          </h4>
        </div>
        
        <MissionCard
          title="Daily Reviewer"
          description="Submit 1 review today"
          progress={dailyReviewProgress}
          required={1}
          reward="20 points"
          color="#FF6B35"
        />
      </div>

      {/* Weekly Missions */}
      <div style={{ marginBottom: '3rem' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          marginBottom: '1.5rem',
          padding: '1rem',
          background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(16, 185, 129, 0.05) 100%)',
          borderRadius: '1rem',
          border: '2px solid rgba(16, 185, 129, 0.3)'
        }}>
          <span style={{ fontSize: '2rem' }}>📅</span>
          <h4 style={{ 
            color: '#10B981', 
            fontSize: '1.5rem', 
            margin: 0, 
            fontWeight: '800',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            WEEKLY MISSIONS
          </h4>
        </div>
        
        <MissionCard
          title="Coffee Enthusiast"
          description="Review 3 products this week"
          progress={weeklyReviewProgress}
          required={3}
          reward="100 points + Badge"
          color="#10B981"
        />

        <MissionCard
          title="Game Master"
          description="Win 5 games this week"
          progress={weeklyGameProgress}
          required={5}
          reward="150 points"
          color="#10B981"
        />
      </div>

      {/* Special Challenges */}
      <div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          marginBottom: '1.5rem',
          padding: '1rem',
          background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(139, 92, 246, 0.05) 100%)',
          borderRadius: '1rem',
          border: '2px solid rgba(139, 92, 246, 0.3)'
        }}>
          <span style={{ fontSize: '2rem' }}>⭐</span>
          <h4 style={{ 
            color: '#8B5CF6', 
            fontSize: '1.5rem', 
            margin: 0, 
            fontWeight: '800',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            SPECIAL CHALLENGES
          </h4>
        </div>
        
        <MissionCard
          title="Category Master"
          description="Try all products in one category"
          progress={0}
          required={10}
          reward="250 points + Exclusive Badge"
          color="#8B5CF6"
        />

        <MissionCard
          title="Ultimate Reviewer"
          description="Write 50 detailed reviews"
          progress={totalReviews}
          required={50}
          reward="500 points + Legendary Badge"
          color="#8B5CF6"
        />

        <MissionCard
          title="Perfect Streak"
          description="Review products for 7 days in a row"
          progress={0}
          required={7}
          reward="300 points"
          color="#8B5CF6"
        />
      </div>

      {/* Info Box */}
      <div style={{
        marginTop: '3rem',
        background: 'linear-gradient(135deg, rgba(252, 211, 77, 0.1) 0%, rgba(252, 211, 77, 0.05) 100%)',
        border: '2px solid rgba(252, 211, 77, 0.3)',
        borderRadius: '1rem',
        padding: '1.5rem',
        textAlign: 'center'
      }}>
        <p style={{ 
          color: '#FCD34D', 
          fontSize: '1.1rem', 
          fontWeight: '700', 
          margin: 0,
          textTransform: 'uppercase',
          letterSpacing: '0.5px'
        }}>
          💡 Complete missions to earn extra points and unlock exclusive badges!
        </p>
      </div>
    </div>
  );
};

export default PassportMissions;