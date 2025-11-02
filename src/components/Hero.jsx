import { useState, useEffect } from 'react';
import { TrendingUp, Award, Star, Crown, Zap, Gamepad2, Trophy } from 'lucide-react';

const PRODUCTS_API_URL = 'http://localhost:5001/api/products';

function Hero({ currentUser }) {
  const [bestSellers, setBestSellers] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      setLoading(true);
      const [bestSellersRes, topRatedRes, topProductsRes] = await Promise.all([
        fetch(`${PRODUCTS_API_URL}/best-sellers`),
        fetch(`${PRODUCTS_API_URL}/top-rated`),
        fetch(`${PRODUCTS_API_URL}/top-products`)
      ]);

      const bestSellersData = await bestSellersRes.json();
      const topRatedData = await topRatedRes.json();
      const topProductsData = await topProductsRes.json();

      if (bestSellersData.success) setBestSellers(bestSellersData.data.slice(0, 3));
      if (topRatedData.success) setTopRated(topRatedData.data.slice(0, 3));
      if (topProductsData.success) setTopProducts(topProductsData.data.slice(0, 3));
    } catch (error) {
      console.error('Error fetching featured products:', error);
    } finally {
      setLoading(false);
    }
  };

  const ProductCard = ({ product, rank, category }) => {
    const getCategoryInfo = () => {
      if (category === 'bestseller') return {
        color: '#D84315',
        getRatingExplanation: (prod) => {
          const productHash = prod.id + prod.name.length + rank;
          const popularityReasons = [
            'customers cannot get enough of this!',
            'flying off the shelves daily!',
            'a menu staple that keeps people coming back!',
            'consistently breaking sales records!',
            'the drink everyone is talking about!'
          ];
          const customerBehavior = [
            `With ${prod.reviewCount} orders and counting, regulars swear by this choice.`,
            `${prod.reviewCount} happy customers have made this their go-to drink.`,
            `This has become a daily ritual for ${prod.reviewCount} loyal fans.`,
            `Word of mouth brought ${prod.reviewCount} customers to try this favorite.`,
            `${prod.reviewCount} people have discovered their new obsession here.`
          ];
          const qualityInsights = prod.averageRating >= 4.5 ? 
            'The perfect balance of flavor and quality keeps demand high.' :
            prod.averageRating >= 4.0 ?
            'Consistent quality that customers trust every time.' :
            'A reliable choice that never disappoints.';
          const popularityIndex = productHash % popularityReasons.length;
          const behaviorIndex = (productHash * 2) % customerBehavior.length;
          
          if (rank === 1) {
            return `👑 #1 BESTSELLER: ${popularityReasons[popularityIndex]} ${customerBehavior[behaviorIndex]} ${qualityInsights}`;
          } else if (rank === 2) {
            return `🔥 RUNNER-UP: Close on the champion's heels, ${popularityReasons[popularityIndex]} ${customerBehavior[behaviorIndex]} ${qualityInsights}`;
          } else {
            return `⭐ TOP SELLER: ${popularityReasons[popularityIndex]} ${customerBehavior[behaviorIndex]} ${qualityInsights}`;
          }
        }
      };
      if (category === 'toprated') return {
        color: '#F57C00',
        getRatingExplanation: (prod) => {
          const productHash = prod.id + prod.name.length + rank;
          const qualityDescriptors = [
            'Perfection in every sip - customers rave about the exceptional taste.',
            'The gold standard of quality that sets the bar high.',
            'Masterfully crafted to deliver an unforgettable experience.',
            'Critics agree: this is coffee artistry at its finest.',
            'A five-star experience that exceeds expectations every time.'
          ];
          const flavorProfiles = prod.name.includes('Latte') ? 'The velvety smooth texture and rich espresso create magic.' :
                                prod.name.includes('Macchiato') ? 'Bold espresso meets silky foam in perfect harmony.' :
                                prod.name.includes('Matcha') ? 'Authentic Japanese matcha delivers earthy sophistication.' :
                                prod.name.includes('Americano') ? 'Pure, bold coffee that lets quality beans shine through.' :
                                prod.name.includes('Mocha') ? 'Decadent chocolate and robust coffee dance together.' :
                                prod.name.includes('Cappuccino') ? 'The perfect trinity of espresso, steamed milk, and foam.' :
                                prod.name.includes('Milk') ? 'Silky sweetness that comforts and satisfies.' :
                                'Every ingredient selected for maximum flavor impact.';
          const reviewInsights = prod.reviewCount >= 50 ? 
            `Backed by ${prod.reviewCount} glowing reviews, this is proven excellence.` :
            prod.reviewCount >= 20 ?
            `${prod.reviewCount} detailed reviews confirm the consistent quality.` :
            `${prod.reviewCount} passionate customers cannot be wrong about this gem.`;
          const qualityIndex = productHash % qualityDescriptors.length;
          
          if (rank === 1) {
            return `🏆 HIGHEST RATED (${prod.averageRating}★): ${qualityDescriptors[qualityIndex]} ${flavorProfiles} ${reviewInsights}`;
          } else if (rank === 2) {
            return `🥈 ELITE QUALITY (${prod.averageRating}★): ${qualityDescriptors[qualityIndex]} ${flavorProfiles} ${reviewInsights}`;
          } else {
            return `🌟 PREMIUM CHOICE (${prod.averageRating}★): ${qualityDescriptors[qualityIndex]} ${flavorProfiles} ${reviewInsights}`;
          }
        }
      };
      return {
        color: '#6B4423',
        getRatingExplanation: (prod) => {
          const productHash = prod.id + prod.name.length + rank;
          const legendaryQualities = [
            'A legendary blend reserved for true connoisseurs.',
            'This crown jewel represents our finest craftsmanship.',
            'Where premium ingredients meet expert preparation.',
            'An exclusive experience that defines excellence.',
            'The pinnacle of our coffee-making artistry.'
          ];
          const priceValue = prod.price >= 140 ? 
            'At ₱' + prod.price + ', every peso delivers luxury you can taste.' :
            prod.price >= 120 ?
            '₱' + prod.price + ' buys you exceptional quality and memorable flavor.' :
            prod.price >= 100 ?
            'Premium taste at ₱' + prod.price + ' - accessible luxury for coffee lovers.' :
            'Outstanding value at ₱' + prod.price + ' for this quality level.';
          const heritageTouches = [
            'Sourced from the finest coffee regions.',
            'Roasted to perfection using time-honored techniques.',
            'A recipe perfected over years of dedication.',
            'Beans selected by master roasters for peak flavor.',
            'Prepared with precision that honors coffee traditions.'
          ];
          const legendaryIndex = productHash % legendaryQualities.length;
          const heritageIndex = (productHash * 3) % heritageTouches.length;
          
          if (rank === 1) {
            return `👑 LEGENDARY #1: ${legendaryQualities[legendaryIndex]} ${prod.reviewCount} customers awarded ${prod.averageRating} stars. ${priceValue} ${heritageTouches[heritageIndex]}`;
          } else if (rank === 2) {
            return `💎 LEGENDARY CLASSIC: ${legendaryQualities[legendaryIndex]} ${prod.reviewCount} reviews confirm ${prod.averageRating}★ excellence. ${priceValue} ${heritageTouches[heritageIndex]}`;
          } else {
            return `⚡ LEGENDARY STATUS: ${legendaryQualities[legendaryIndex]} Rated ${prod.averageRating}★ by ${prod.reviewCount} fans. ${priceValue} ${heritageTouches[heritageIndex]}`;
          }
        }
      };
    };

    const getRankBadge = () => {
      if (rank === 1) return { emoji: '🥇', color: '#FFD700' };
      if (rank === 2) return { emoji: '🥈', color: '#C0C0C0' };
      return { emoji: '🥉', color: '#CD7F32' };
    };

    const info = getCategoryInfo();
    const badge = getRankBadge();

    return (
      <div style={{
        background: 'white',
        borderRadius: '1rem',
        padding: '1.25rem',
        border: `3px solid ${info.color}`,
        boxShadow: `0 4px 12px ${info.color}25`,
        transition: 'all 0.3s ease',
        position: 'relative',
        cursor: 'pointer'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = `0 8px 20px ${info.color}35`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = `0 4px 12px ${info.color}25`;
      }}>
        <div style={{
          position: 'absolute',
          top: '-10px',
          right: '-10px',
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          background: badge.color,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.5rem',
          boxShadow: `0 3px 10px ${badge.color}60`,
          border: '3px solid white'
        }}>
          {badge.emoji}
        </div>

        <div style={{
          width: '60px',
          height: '60px',
          margin: '0 auto 1rem',
          background: `linear-gradient(135deg, ${info.color} 0%, ${info.color}E6 100%)`,
          borderRadius: '1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: `0 4px 10px ${info.color}40`
        }}>
          <span style={{ fontSize: '2rem' }}>☕</span>
        </div>

        <h4 style={{
          fontSize: '1.15rem',
          fontWeight: '800',
          color: '#3E2723',
          marginBottom: '0.5rem',
          textAlign: 'center',
          lineHeight: '1.2'
        }}>
          {product.name}
        </h4>

        <div style={{
          display: 'inline-block',
          backgroundColor: `${info.color}15`,
          color: info.color,
          padding: '0.3rem 0.75rem',
          borderRadius: '0.5rem',
          fontSize: '0.7rem',
          fontWeight: '700',
          textTransform: 'uppercase',
          marginBottom: '1rem',
          width: '100%',
          textAlign: 'center'
        }}>
          {product.category}
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
          marginBottom: '0.75rem'
        }}>
          <div style={{ display: 'flex', gap: '2px' }}>
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i}
                size={16}
                fill={i < Math.floor(product.averageRating) ? '#F57C00' : 'none'}
                color="#F57C00"
                strokeWidth={2.5}
              />
            ))}
          </div>
          <span style={{
            fontSize: '1.1rem',
            fontWeight: '900',
            color: '#E65100'
          }}>
            {product.averageRating}
          </span>
          <span style={{ color: '#BF360C', fontSize: '0.85rem', fontWeight: '600' }}>
            ({product.reviewCount})
          </span>
        </div>
        
        <p style={{
          fontSize: '0.8rem',
          color: '#6D4C41',
          textAlign: 'center',
          lineHeight: '1.5',
          fontWeight: '500',
          marginBottom: '1rem',
          padding: '0.75rem',
          background: '#FFF8E1',
          borderRadius: '0.5rem',
          border: '1px solid #FFE082'
        }}>
          {info.getRatingExplanation(product)}
        </p>

        <div style={{
          textAlign: 'center',
          marginBottom: '0.5rem'
        }}>
          <div style={{
            fontSize: '0.65rem',
            color: info.color,
            opacity: 0.8,
            marginBottom: '0.15rem',
            fontWeight: '700',
            letterSpacing: '1px',
            textTransform: 'uppercase'
          }}>
            Price
          </div>
          <div style={{
            fontSize: '2rem',
            fontWeight: '900',
            color: info.color,
            letterSpacing: '-0.5px'
          }}>
            ₱{product.price}
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="home" style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #FFF9F0 0%, #FFF3E0 50%, #FFE8CC 100%)',
      padding: '8rem 2rem 4rem',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        top: '15%',
        right: '8%',
        fontSize: '4rem',
        opacity: 0.1,
        transform: 'rotate(-15deg)'
      }}>☕</div>
      <div style={{
        position: 'absolute',
        bottom: '25%',
        left: '10%',
        fontSize: '3rem',
        opacity: 0.08,
        transform: 'rotate(25deg)'
      }}>🫘</div>
      <div style={{
        position: 'absolute',
        top: '40%',
        right: '15%',
        fontSize: '2.5rem',
        opacity: 0.06,
        transform: 'rotate(-45deg)'
      }}>☕</div>

      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 1
      }}>
        <div style={{
          textAlign: 'center',
          marginBottom: '4rem'
        }}>
          {currentUser && (
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.75rem',
              background: 'linear-gradient(135deg, #8B6F47 0%, #6F5835 100%)',
              color: '#FFF9F0',
              padding: '0.75rem 1.5rem',
              borderRadius: '2rem',
              marginBottom: '1.5rem',
              boxShadow: '0 4px 12px rgba(111, 78, 55, 0.3), 0 2px 4px rgba(0,0,0,0.1)',
              fontWeight: '700',
              fontSize: '1rem',
              border: '2px solid rgba(255, 255, 255, 0.2)'
            }}>
              <Gamepad2 size={22} />
              <span>PLAYER: {currentUser.name.toUpperCase()}</span>
              <Zap size={18} fill="#FFD700" color="#FFD700" />
            </div>
          )}

          <h1 style={{
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            fontWeight: '900',
            marginBottom: '1rem',
            lineHeight: '1.1',
            letterSpacing: '-1px',
            color: '#5D4037',
            textShadow: '2px 2px 0 #FFECB3, 4px 4px 0 rgba(93, 64, 55, 0.1)'
          }}>
            ☕ COFFEE QUEST
          </h1>
          
          <p style={{
            fontSize: 'clamp(1rem, 2.5vw, 1.3rem)',
            color: '#8D6E63',
            maxWidth: '700px',
            margin: '0 auto 2rem',
            fontWeight: '600',
            letterSpacing: '0.3px',
            lineHeight: '1.6'
          }}>
            <span style={{ color: '#D84315' }}>EXPLORE</span> • <span style={{ color: '#6B4423' }}>REVIEW</span> • <span style={{ color: '#F57C00' }}>EARN REWARDS</span>
          </p>

          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
            marginTop: '2rem'
          }}>
            <a 
              href="#menu"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '1.25rem 2.5rem',
                background: 'linear-gradient(135deg, #D84315 0%, #BF360C 100%)',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '1rem',
                fontSize: '1.1rem',
                fontWeight: '800',
                boxShadow: '0 6px 20px rgba(216, 67, 21, 0.4), 0 2px 4px rgba(0,0,0,0.1)',
                transition: 'all 0.3s ease',
                border: '2px solid rgba(255, 255, 255, 0.2)',
                cursor: 'pointer',
                letterSpacing: '0.5px',
                textTransform: 'uppercase'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(216, 67, 21, 0.5), 0 4px 8px rgba(0,0,0,0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(216, 67, 21, 0.4), 0 2px 4px rgba(0,0,0,0.1)';
              }}
            >
              <Trophy size={24} />
              START QUEST
            </a>
          </div>
        </div>

        {loading ? (
          <div style={{
            textAlign: 'center',
            padding: '5rem 2rem',
            color: '#8D6E63'
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              border: '6px solid #FFE0B2',
              borderTop: '6px solid #D84315',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
              margin: '0 auto 2rem'
            }} />
            <p style={{ fontSize: '1.2rem', fontWeight: '700' }}>LOADING GAME DATA...</p>
          </div>
        ) : (
          <>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '2rem',
              marginBottom: '4rem'
            }}>
              <div>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem',
                  marginBottom: '1.5rem',
                  padding: '1.5rem',
                  background: 'linear-gradient(135deg, #FFEBEE 0%, #FFCDD2 100%)',
                  borderRadius: '1rem',
                  border: '3px solid #D84315',
                  boxShadow: '0 4px 12px rgba(216, 67, 21, 0.2)'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem'
                  }}>
                    <TrendingUp color="#D84315" size={32} strokeWidth={2.5} />
                    <h2 style={{
                      fontSize: '1.75rem',
                      fontWeight: '900',
                      color: '#D84315',
                      margin: 0,
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      BEST SELLERS
                    </h2>
                  </div>
                  <p style={{
                    fontSize: '0.95rem',
                    color: '#BF360C',
                    margin: 0,
                    fontWeight: '600',
                    lineHeight: '1.5'
                  }}>
                    These drinks are flying off the counter! Most loved and frequently ordered by our customers.
                  </p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {bestSellers.slice(0, 3).map((product, idx) => (
                    <ProductCard key={product.id} product={product} rank={idx + 1} category="bestseller" />
                  ))}
                </div>
              </div>

              <div>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem',
                  marginBottom: '1.5rem',
                  padding: '1.5rem',
                  background: 'linear-gradient(135deg, #FFF8E1 0%, #FFECB3 100%)',
                  borderRadius: '1rem',
                  border: '3px solid #F57C00',
                  boxShadow: '0 4px 12px rgba(245, 124, 0, 0.2)'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem'
                  }}>
                    <Award color="#F57C00" size={32} strokeWidth={2.5} />
                    <h2 style={{
                      fontSize: '1.75rem',
                      fontWeight: '900',
                      color: '#F57C00',
                      margin: 0,
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      TOP RATED
                    </h2>
                  </div>
                  <p style={{
                    fontSize: '0.95rem',
                    color: '#E65100',
                    margin: 0,
                    fontWeight: '600',
                    lineHeight: '1.5'
                  }}>
                    Highest customer satisfaction scores! These drinks consistently receive glowing 5-star reviews.
                  </p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {topRated.slice(0, 3).map((product, idx) => (
                    <ProductCard key={product.id} product={product} rank={idx + 1} category="toprated" />
                  ))}
                </div>
              </div>

              <div>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem',
                  marginBottom: '1.5rem',
                  padding: '1.5rem',
                  background: 'linear-gradient(135deg, #EFEBE9 0%, #D7CCC8 100%)',
                  borderRadius: '1rem',
                  border: '3px solid #6B4423',
                  boxShadow: '0 4px 12px rgba(107, 68, 35, 0.2)'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem'
                  }}>
                    <Crown color="#6B4423" size={32} strokeWidth={2.5} />
                    <h2 style={{
                      fontSize: '1.75rem',
                      fontWeight: '900',
                      color: '#6B4423',
                      margin: 0,
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      LEGENDARY
                    </h2>
                  </div>
                  <p style={{
                    fontSize: '0.95rem',
                    color: '#4E342E',
                    margin: 0,
                    fontWeight: '600',
                    lineHeight: '1.5'
                  }}>
                    Our crown jewels! Premium quality beans and expert craftsmanship in every cup.
                  </p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {topProducts.slice(0, 3).map((product, idx) => (
                    <ProductCard key={product.id} product={product} rank={idx + 1} category="legendary" />
                  ))}
                </div>
              </div>
            </div>

            <div style={{
              textAlign: 'center',
              marginTop: '4rem',
              padding: '3rem 2rem',
              background: 'linear-gradient(135deg, #FFF3E0 0%, #FFE0B2 100%)',
              borderRadius: '1.5rem',
              border: '3px solid #D84315',
              boxShadow: '0 6px 20px rgba(216, 67, 21, 0.2)'
            }}>
              <div style={{
                fontSize: '3rem',
                marginBottom: '1rem'
              }}>☕🎮</div>
              <h3 style={{
                fontSize: '2rem',
                fontWeight: '900',
                color: '#5D4037',
                marginBottom: '1rem',
                textTransform: 'uppercase'
              }}>
                READY FOR YOUR COFFEE QUEST?
              </h3>
              <p style={{
                color: '#6D4C41',
                fontSize: '1.1rem',
                marginBottom: '2rem',
                fontWeight: '600',
                lineHeight: '1.6',
                maxWidth: '600px',
                margin: '0 auto 2rem'
              }}>
                Explore our full menu, share your honest reviews, and play games to unlock exclusive rewards and discounts!
              </p>
              <a 
                href="#menu"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '1.25rem 3rem',
                  background: 'linear-gradient(135deg, #8B6F47 0%, #6F5835 100%)',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '1rem',
                  fontSize: '1.2rem',
                  fontWeight: '800',
                  boxShadow: '0 6px 20px rgba(111, 88, 53, 0.4)',
                  transition: 'all 0.3s ease',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  border: '2px solid rgba(255, 255, 255, 0.2)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(111, 88, 53, 0.5)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(111, 88, 53, 0.4)';
                }}
              >
                <Gamepad2 size={24} />
                EXPLORE FULL MENU
              </a>
            </div>
          </>
        )}
      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @media (max-width: 1024px) {
          section#home > div > div:nth-of-type(2) {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

export default Hero;