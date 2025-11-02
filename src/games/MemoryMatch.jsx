import { useState, useEffect } from 'react';
import { GAME_ITEMS, DIFFICULTY_SETTINGS } from './utils/gameConfig';

export default function MemoryMatch({ difficulty = 'beginner', onComplete, timeLeft }) {
  const settings = DIFFICULTY_SETTINGS[difficulty].memory;
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedPairs, setMatchedPairs] = useState([]);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    initializeGame();
  }, []);

  useEffect(() => {
    // Check if game is won
    if (matchedPairs.length === settings.pairs) {
      const isPerfect = moves === settings.pairs; // Minimum moves possible
      onComplete({
        score: (matchedPairs.length / settings.pairs) * 100,
        passed: matchedPairs.length >= settings.passThreshold,
        isPerfect,
        moves
      });
    }
  }, [matchedPairs]);

  const initializeGame = () => {
    const selectedItems = GAME_ITEMS.memory.slice(0, settings.pairs);
    const gameCards = [...selectedItems, ...selectedItems]
      .map((item, index) => ({
        ...item,
        uniqueId: index,
        isFlipped: false,
        isMatched: false
      }))
      .sort(() => Math.random() - 0.5);
    
    setCards(gameCards);
  };

  const handleCardClick = (clickedCard) => {
    if (
      flippedCards.length === 2 ||
      clickedCard.isMatched ||
      flippedCards.find(c => c.uniqueId === clickedCard.uniqueId)
    ) {
      return;
    }

    const newFlipped = [...flippedCards, clickedCard];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(moves + 1);
      
      if (newFlipped[0].id === newFlipped[1].id) {
        // Match found!
        setTimeout(() => {
          setMatchedPairs([...matchedPairs, newFlipped[0].id]);
          setCards(cards.map(card => 
            card.id === newFlipped[0].id ? { ...card, isMatched: true } : card
          ));
          setFlippedCards([]);
        }, 500);
      } else {
        // No match
        setTimeout(() => {
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  const isCardFlipped = (card) => {
    return card.isMatched || flippedCards.find(c => c.uniqueId === card.uniqueId);
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '2rem',
      padding: '2rem',
      width: '100%',
      maxWidth: '600px'
    }}>
      <div style={{
        display: 'flex',
        gap: '2rem',
        fontSize: '1.1rem',
        fontWeight: '600',
        color: '#1F2937'
      }}>
        <div>Moves: {moves}</div>
        <div>Matched: {matchedPairs.length}/{settings.pairs}</div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: `repeat(4, 1fr)`,
        gap: '1rem',
        width: '100%'
      }}>
        {cards.map((card) => {
          const flipped = isCardFlipped(card);
          return (
            <div
              key={card.uniqueId}
              onClick={() => handleCardClick(card)}
              style={{
                aspectRatio: '1',
                backgroundColor: flipped 
                  ? (card.isMatched ? '#10B981' : '#F59E0B')
                  : '#E5E7EB',
                borderRadius: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '3rem',
                cursor: card.isMatched ? 'default' : 'pointer',
                transform: flipped ? 'rotateY(0deg)' : 'rotateY(180deg)',
                transition: 'all 0.3s',
                boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                userSelect: 'none'
              }}
              onMouseEnter={(e) => {
                if (!card.isMatched && !flipped) {
                  e.currentTarget.style.transform = 'rotateY(180deg) scale(1.05)';
                }
              }}
              onMouseLeave={(e) => {
                if (!flipped) {
                  e.currentTarget.style.transform = 'rotateY(180deg)';
                }
              }}
            >
              {flipped ? card.emoji : '❓'}
            </div>
          );
        })}
      </div>

      <div style={{
        fontSize: '0.875rem',
        color: '#6B7280',
        textAlign: 'center'
      }}>
        Match all pairs to win! Need {settings.passThreshold}+ pairs to pass.
      </div>
    </div>
  );
}

