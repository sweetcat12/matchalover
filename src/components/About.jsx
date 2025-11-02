function About() {
  return (
    <section id="about" style={{
      padding: '6rem 2rem',
      background: 'linear-gradient(135deg, #FFF9F0 0%, #FFF3E0 50%, #FFE8CC 100%)',
      minHeight: '100vh',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        top: '20%',
        right: '10%',
        fontSize: '6rem',
        opacity: 0.06,
        transform: 'rotate(-20deg)'
      }}>☕</div>
      <div style={{
        position: 'absolute',
        bottom: '30%',
        left: '5%',
        fontSize: '5rem',
        opacity: 0.05,
        transform: 'rotate(25deg)'
      }}>🫘</div>
      <div style={{
        position: 'absolute',
        top: '50%',
        right: '5%',
        fontSize: '4rem',
        opacity: 0.04,
        transform: 'rotate(-45deg)'
      }}>🎮</div>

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
            ☕ About Us
          </h2>
          <p style={{
            fontSize: '1.2rem',
            color: '#8D6E63',
            fontWeight: '600',
            maxWidth: '700px',
            margin: '0 auto',
            lineHeight: '1.6'
          }}>
            Where Coffee Meets Gaming: Your Favorite Cozy Haven
          </p>
        </div>

        <div style={{
          background: 'white',
          borderRadius: '1.5rem',
          padding: '3rem 2.5rem',
          marginBottom: '3rem',
          border: '3px solid #D7CCC8',
          boxShadow: '0 6px 20px rgba(93, 64, 55, 0.15)',
          transition: 'all 0.3s ease'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            marginBottom: '2rem'
          }}>
            <div style={{
              width: '60px',
              height: '60px',
              background: 'linear-gradient(135deg, #8B6F47 0%, #6F5835 100%)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2rem',
              boxShadow: '0 4px 12px rgba(111, 88, 53, 0.3)'
            }}>
              📖
            </div>
            <h3 style={{
              fontSize: '2rem',
              fontWeight: '800',
              color: '#5D4037',
              margin: 0
            }}>
              Our Story
            </h3>
          </div>
          
          <p style={{
            fontSize: '1.1rem',
            color: '#6D4C41',
            lineHeight: '1.8',
            marginBottom: '1.5rem',
            textAlign: 'center'
          }}>
            Welcome to <strong style={{ color: '#8B6F47' }}>CoffeePlease</strong>, where the rich aroma of freshly brewed coffee meets the excitement of gaming! Founded in the heart of Mangaldan, Pangasinan, we've created a unique space where coffee lovers and gamers unite.
          </p>
          
          <p style={{
            fontSize: '1.1rem',
            color: '#6D4C41',
            lineHeight: '1.8',
            textAlign: 'center'
          }}>
            Our mission is simple: serve exceptional handcrafted beverages while creating a fun, rewarding experience for our community. Every sip, every review, and every game brings you closer to exclusive rewards and discounts!
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem',
          marginBottom: '3rem'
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
              ☕
            </div>
            <h4 style={{
              fontSize: '1.5rem',
              fontWeight: '800',
              color: '#5D4037',
              marginBottom: '1rem',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              Quality Coffee
            </h4>
            <p style={{
              fontSize: '1rem',
              color: '#6D4C41',
              lineHeight: '1.7',
              fontWeight: '500'
            }}>
              Premium beans sourced from the finest farms, expertly roasted and brewed to perfection in every cup.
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
              🎮
            </div>
            <h4 style={{
              fontSize: '1.5rem',
              fontWeight: '800',
              color: '#5D4037',
              marginBottom: '1rem',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              Gaming Rewards
            </h4>
            <p style={{
              fontSize: '1rem',
              color: '#6D4C41',
              lineHeight: '1.7',
              fontWeight: '500'
            }}>
              Play interactive games and earn points! Unlock exclusive discounts and special rewards with every quest.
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
              ⭐
            </div>
            <h4 style={{
              fontSize: '1.5rem',
              fontWeight: '800',
              color: '#5D4037',
              marginBottom: '1rem',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              Community Driven
            </h4>
            <p style={{
              fontSize: '1rem',
              color: '#6D4C41',
              lineHeight: '1.7',
              fontWeight: '500'
            }}>
              Your reviews shape our menu! Share honest feedback and help fellow coffee lovers discover their next favorite drink.
            </p>
          </div>
        </div>

        <div style={{
          background: 'linear-gradient(135deg, #FFE0B2 0%, #FFCC80 100%)',
          borderRadius: '1.5rem',
          padding: '3rem 2.5rem',
          border: '3px solid #F57C00',
          boxShadow: '0 6px 20px rgba(245, 124, 0, 0.25)',
          textAlign: 'center'
        }}>
          <h3 style={{
            fontSize: '2rem',
            fontWeight: '900',
            color: '#5D4037',
            marginBottom: '2rem',
            textTransform: 'uppercase'
          }}>
            What We Believe In
          </h3>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2rem',
            maxWidth: '900px',
            margin: '0 auto'
          }}>
            <div>
              <div style={{
                fontSize: '3rem',
                marginBottom: '0.75rem'
              }}>🌟</div>
              <h5 style={{
                fontSize: '1.2rem',
                fontWeight: '800',
                color: '#D84315',
                marginBottom: '0.5rem'
              }}>
                Excellence
              </h5>
              <p style={{
                fontSize: '0.95rem',
                color: '#6D4C41',
                fontWeight: '600',
                lineHeight: '1.6'
              }}>
                Every drink crafted with passion and precision
              </p>
            </div>

            <div>
              <div style={{
                fontSize: '3rem',
                marginBottom: '0.75rem'
              }}>🤝</div>
              <h5 style={{
                fontSize: '1.2rem',
                fontWeight: '800',
                color: '#D84315',
                marginBottom: '0.5rem'
              }}>
                Community
              </h5>
              <p style={{
                fontSize: '0.95rem',
                color: '#6D4C41',
                fontWeight: '600',
                lineHeight: '1.6'
              }}>
                Building connections one cup at a time
              </p>
            </div>

            <div>
              <div style={{
                fontSize: '3rem',
                marginBottom: '0.75rem'
              }}>🎯</div>
              <h5 style={{
                fontSize: '1.2rem',
                fontWeight: '800',
                color: '#D84315',
                marginBottom: '0.5rem'
              }}>
                Innovation
              </h5>
              <p style={{
                fontSize: '0.95rem',
                color: '#6D4C41',
                fontWeight: '600',
                lineHeight: '1.6'
              }}>
                Blending tradition with modern gaming fun
              </p>
            </div>

            <div>
              <div style={{
                fontSize: '3rem',
                marginBottom: '0.75rem'
              }}>💚</div>
              <h5 style={{
                fontSize: '1.2rem',
                fontWeight: '800',
                color: '#D84315',
                marginBottom: '0.5rem'
              }}>
                Sustainability
              </h5>
              <p style={{
                fontSize: '0.95rem',
                color: '#6D4C41',
                fontWeight: '600',
                lineHeight: '1.6'
              }}>
                Ethically sourced beans and eco-friendly practices
              </p>
            </div>
          </div>
        </div>

        <div style={{
          marginTop: '3rem',
          textAlign: 'center',
          padding: '2.5rem',
          background: 'white',
          borderRadius: '1.5rem',
          border: '3px solid #8B6F47',
          boxShadow: '0 6px 20px rgba(139, 111, 71, 0.15)'
        }}>
          <p style={{
            fontSize: '1.5rem',
            color: '#5D4037',
            fontWeight: '800',
            lineHeight: '1.6',
            marginBottom: '1rem'
          }}>
            Join Our Coffee Quest Today! ☕🎮
          </p>
          <p style={{
            fontSize: '1.1rem',
            color: '#8D6E63',
            fontWeight: '600',
            lineHeight: '1.6'
          }}>
            Start exploring our menu, leave reviews, and unlock amazing rewards!
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;