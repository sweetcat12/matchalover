function Footer() {
  return (
    <footer style={{
      background: 'linear-gradient(135deg, #8B6F47 0%, #6F5835 100%)',
      padding: '2rem 1.5rem',
      borderTop: '3px solid rgba(255, 255, 255, 0.1)',
      position: 'relative'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        <div style={{
          textAlign: 'center',
          marginBottom: '1.5rem'
        }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.75rem',
            marginBottom: '1rem'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              backgroundColor: '#FFF9F0',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.3rem',
              boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
              border: '2px solid rgba(255, 255, 255, 0.3)'
            }}>
              ☕
            </div>
            <span style={{
              fontSize: '1.5rem',
              fontWeight: 'bold',
              color: '#FFF9F0',
              letterSpacing: '0.5px',
              textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
            }}>
              CoffeePlease
            </span>
          </div>
          
          <p style={{
            color: '#FFE8CC',
            fontSize: '0.95rem',
            fontWeight: '600',
            marginBottom: '1rem',
            lineHeight: '1.6'
          }}>
            Where Coffee Meets Gaming • Mangaldan, Pangasinan
          </p>

          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1.5rem',
            flexWrap: 'wrap',
            marginBottom: '1.5rem'
          }}>
            <a 
              href="#home"
              style={{
                color: '#FFF9F0',
                textDecoration: 'none',
                fontSize: '0.9rem',
                fontWeight: '600',
                transition: 'all 0.3s',
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 249, 240, 0.15)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Home
            </a>
            <a 
              href="#about"
              style={{
                color: '#FFF9F0',
                textDecoration: 'none',
                fontSize: '0.9rem',
                fontWeight: '600',
                transition: 'all 0.3s',
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 249, 240, 0.15)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              About
            </a>
            <a 
              href="#menu"
              style={{
                color: '#FFF9F0',
                textDecoration: 'none',
                fontSize: '0.9rem',
                fontWeight: '600',
                transition: 'all 0.3s',
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 249, 240, 0.15)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Menu
            </a>
            <a 
              href="#contact"
              style={{
                color: '#FFF9F0',
                textDecoration: 'none',
                fontSize: '0.9rem',
                fontWeight: '600',
                transition: 'all 0.3s',
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 249, 240, 0.15)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Contact
            </a>
          </div>
        </div>

        <div style={{
          borderTop: '2px solid rgba(255, 249, 240, 0.2)',
          paddingTop: '1.5rem'
        }}>
          <p style={{
            textAlign: 'center',
            color: '#FFF9F0',
            fontSize: '0.9rem',
            fontWeight: '600',
            margin: 0,
            opacity: 0.9
          }}>
            &copy; 2025 CoffeePlease. All rights reserved. Brewed with ❤️ in the Philippines
          </p>
          
          <p style={{
            textAlign: 'center',
            color: '#FFE8CC',
            fontSize: '0.8rem',
            fontWeight: '500',
            marginTop: '0.75rem',
            marginBottom: 0,
            opacity: 0.8
          }}>
            Follow your coffee journey • Play games • Earn rewards
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;