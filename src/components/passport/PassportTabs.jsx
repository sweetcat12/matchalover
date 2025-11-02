import { Trophy, Target, Coffee, Sparkles, Gamepad2, Gift } from 'lucide-react';

const PassportTabs = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'overview', label: 'Overview', icon: Trophy },
    { id: 'products', label: 'My Products', icon: Coffee },
    { id: 'missions', label: 'Missions', icon: Target },
    { id: 'recommendations', label: 'For You', icon: Sparkles },
    { id: 'games', label: 'Games', icon: Gamepad2 },
    { id: 'rewards', label: 'Rewards', icon: Gift }
  ];

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      gap: '0.75rem',
      marginBottom: '3rem',
      flexWrap: 'wrap',
      padding: '0 1rem'
    }}>
      {tabs.map(tab => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.85rem 1.5rem',
              background: isActive 
                ? 'linear-gradient(135deg, #FF6B35 0%, #F43F5E 100%)'
                : 'rgba(255, 255, 255, 0.05)',
              color: isActive ? 'white' : '#9CA3AF',
              border: isActive ? 'none' : '2px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '1rem',
              cursor: 'pointer',
              fontSize: '0.95rem',
              fontWeight: '700',
              transition: 'all 0.3s ease',
              boxShadow: isActive ? '0 4px 20px rgba(255, 107, 53, 0.4)' : 'none',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}
            onMouseEnter={(e) => {
              if (!isActive) {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.color = 'white';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                e.currentTarget.style.color = '#9CA3AF';
                e.currentTarget.style.transform = 'translateY(0)';
              }
            }}
          >
            <Icon size={20} />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default PassportTabs;