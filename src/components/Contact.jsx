function Contact() {
  return (
    <section id="contact" style={{
      padding: '6rem 2rem',
      background: 'linear-gradient(135deg, #FFF9F0 0%, #FFF3E0 50%, #FFE8CC 100%)',
      minHeight: '70vh',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        top: '10%',
        right: '5%',
        fontSize: '5rem',
        opacity: 0.08,
        transform: 'rotate(15deg)'
      }}>☕</div>
      <div style={{
        position: 'absolute',
        bottom: '15%',
        left: '8%',
        fontSize: '4rem',
        opacity: 0.06,
        transform: 'rotate(-20deg)'
      }}>🫘</div>

      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 1
      }}>
        <div style={{
          textAlign: 'center',
          marginBottom: '4rem'
        }}>
          <h2 style={{
            fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
            fontWeight: '900',
            color: '#5D4037',
            marginBottom: '1rem',
            textShadow: '2px 2px 0 #FFECB3'
          }}>
            ☕ Visit Us Today
          </h2>
          <p style={{
            fontSize: '1.2rem',
            color: '#8D6E63',
            fontWeight: '600',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            Come experience our cozy café and handcrafted beverages!
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '1.25rem',
            padding: '2.5rem 2rem',
            border: '3px solid #D84315',
            boxShadow: '0 6px 20px rgba(216, 67, 21, 0.2)',
            transition: 'all 0.3s ease',
            textAlign: 'center'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-8px)';
            e.currentTarget.style.boxShadow = '0 12px 30px rgba(216, 67, 21, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(216, 67, 21, 0.2)';
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              margin: '0 auto 1.5rem',
              background: 'linear-gradient(135deg, #D84315 0%, #BF360C 100%)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2.5rem',
              boxShadow: '0 4px 12px rgba(216, 67, 21, 0.4)'
            }}>
              📍
            </div>
            <h3 style={{
              fontSize: '1.5rem',
              fontWeight: '800',
              color: '#5D4037',
              marginBottom: '1rem',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              Location
            </h3>
            <p style={{
              fontSize: '1.05rem',
              color: '#6D4C41',
              lineHeight: '1.8',
              fontWeight: '600'
            }}>
              Guiguilonen National Highway<br />
              Mangaldan, Pangasinan
            </p>
          </div>

          <div style={{
            background: 'white',
            borderRadius: '1.25rem',
            padding: '2.5rem 2rem',
            border: '3px solid #F57C00',
            boxShadow: '0 6px 20px rgba(245, 124, 0, 0.2)',
            transition: 'all 0.3s ease',
            textAlign: 'center'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-8px)';
            e.currentTarget.style.boxShadow = '0 12px 30px rgba(245, 124, 0, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(245, 124, 0, 0.2)';
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              margin: '0 auto 1.5rem',
              background: 'linear-gradient(135deg, #F57C00 0%, #E65100 100%)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2.5rem',
              boxShadow: '0 4px 12px rgba(245, 124, 0, 0.4)'
            }}>
              📞
            </div>
            <h3 style={{
              fontSize: '1.5rem',
              fontWeight: '800',
              color: '#5D4037',
              marginBottom: '1rem',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              Phone
            </h3>
            <p style={{
              fontSize: '1.05rem',
              color: '#6D4C41',
              lineHeight: '1.8',
              fontWeight: '600'
            }}>
              (075) 555-CAFE<br />
              0917-555-1234
            </p>
          </div>

          <div style={{
            background: 'white',
            borderRadius: '1.25rem',
            padding: '2.5rem 2rem',
            border: '3px solid #8B6F47',
            boxShadow: '0 6px 20px rgba(139, 111, 71, 0.2)',
            transition: 'all 0.3s ease',
            textAlign: 'center'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-8px)';
            e.currentTarget.style.boxShadow = '0 12px 30px rgba(139, 111, 71, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(139, 111, 71, 0.2)';
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              margin: '0 auto 1.5rem',
              background: 'linear-gradient(135deg, #8B6F47 0%, #6F5835 100%)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2.5rem',
              boxShadow: '0 4px 12px rgba(139, 111, 71, 0.4)'
            }}>
              🕒
            </div>
            <h3 style={{
              fontSize: '1.5rem',
              fontWeight: '800',
              color: '#5D4037',
              marginBottom: '1rem',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              Hours
            </h3>
            <p style={{
              fontSize: '1.05rem',
              color: '#6D4C41',
              lineHeight: '1.8',
              fontWeight: '600'
            }}>
              Mon-Sun<br />
              11:00 AM - 10:00 PM
            </p>
          </div>
        </div>

        <div style={{
          marginTop: '4rem',
          textAlign: 'center',
          padding: '2.5rem',
          background: 'linear-gradient(135deg, rgba(139, 111, 71, 0.1) 0%, rgba(111, 88, 53, 0.1) 100%)',
          borderRadius: '1.5rem',
          border: '3px solid rgba(139, 111, 71, 0.3)'
        }}>
          <p style={{
            fontSize: '1.3rem',
            color: '#5D4037',
            fontWeight: '700',
            lineHeight: '1.6',
            margin: 0
          }}>
            We can't wait to serve you! ☕✨
          </p>
        </div>
      </div>
    </section>
  );
}

export default Contact;