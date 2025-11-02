import { useState, useEffect } from 'react';

const API_URL = 'http://localhost:5001/api/games';

export default function QuickQuiz({ 
  difficulty = 'beginner', 
  productId, 
  userId, 
  reviewData,
  onComplete, 
  timeLeft 
}) {
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      // 🆕 UPDATED: Use different endpoints based on game type
      if (productId && reviewData) {
        // Review-based game: personalized questions
        const response = await fetch(`${API_URL}/quiz/generate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            productId,
            userId,
            rating: reviewData.rating || 5,
            comment: reviewData.comment || ''
          })
        });

        const result = await response.json();
        if (result.success) {
          setQuestions(result.data.questions);
          setLoading(false);
          return;
        }
      } else {
        // 🆕 Standalone game: random AI-generated questions
        const response = await fetch(`${API_URL}/quiz/random`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId })
        });

        const result = await response.json();
        if (result.success) {
          setQuestions(result.data.questions);
          setLoading(false);
          return;
        }
      }
      
      // Fallback if both fail
      setQuestions(getFallbackQuestions());
      setLoading(false);
    } catch (error) {
      console.error('Error fetching quiz:', error);
      // Use fallback questions
      setQuestions(getFallbackQuestions());
      setLoading(false);
    }
  };

  const handleAnswerSelect = (answer) => {
    if (selectedAnswer) return; // Already answered

    setSelectedAnswer(answer);
    const currentQ = questions[currentQuestion];
    const isCorrect = answer === currentQ.correctAnswer;

    if (isCorrect) {
      setCorrectAnswers(correctAnswers + 1);
    }

    setShowExplanation(true);

    // Move to next question or end game
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowExplanation(false);
      } else {
        // Quiz complete
        const totalCorrect = isCorrect ? correctAnswers + 1 : correctAnswers;
        onComplete({
          score: (totalCorrect / questions.length) * 100,
          passed: totalCorrect >= 2,
          isPerfect: totalCorrect === questions.length,
          correctAnswers: totalCorrect,
          totalQuestions: questions.length
        });
      }
    }, 2500);
  };

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '400px',
        gap: '1rem'
      }}>
        <div style={{
          fontSize: '3rem',
          animation: 'spin 1s linear infinite'
        }}>
          🧠
        </div>
        <div style={{ fontSize: '1.2rem', color: '#6B7280' }}>
          {productId ? 'AI is crafting personalized questions...' : '🤖 Gemini AI is creating fresh trivia...'}
        </div>
        <style>
          {`
            @keyframes spin {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
          `}
        </style>
      </div>
    );
  }

  if (questions.length === 0) {
    return <div>Error loading quiz. Please try again.</div>;
  }

  const currentQ = questions[currentQuestion];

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
      {/* Progress */}
      <div style={{
        width: '100%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{
          fontSize: '1rem',
          fontWeight: '600',
          color: '#6B7280'
        }}>
          Question {currentQuestion + 1} of {questions.length}
        </div>
        <div style={{
          fontSize: '1rem',
          fontWeight: '600',
          color: '#D97706'
        }}>
          Correct: {correctAnswers}
        </div>
      </div>

      {/* Progress Bar */}
      <div style={{
        width: '100%',
        height: '8px',
        backgroundColor: '#E5E7EB',
        borderRadius: '4px',
        overflow: 'hidden'
      }}>
        <div style={{
          width: `${((currentQuestion + 1) / questions.length) * 100}%`,
          height: '100%',
          backgroundColor: '#D97706',
          transition: 'width 0.3s'
        }} />
      </div>

      {/* Question */}
      <div style={{
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '1rem',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        width: '100%'
      }}>
        <h3 style={{
          fontSize: '1.5rem',
          fontWeight: 'bold',
          color: '#1F2937',
          marginBottom: '2rem',
          textAlign: 'center'
        }}>
          {currentQ.question}
        </h3>

        {/* Options */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          {currentQ.options.map((option, index) => {
            const isSelected = selectedAnswer === option;
            const isCorrect = option === currentQ.correctAnswer;
            const showResult = selectedAnswer !== null;

            let backgroundColor = '#F3F4F6';
            let borderColor = '#D1D5DB';
            let color = '#1F2937';

            if (showResult) {
              if (isCorrect) {
                backgroundColor = '#D1FAE5';
                borderColor = '#10B981';
                color = '#065F46';
              } else if (isSelected && !isCorrect) {
                backgroundColor = '#FEE2E2';
                borderColor = '#EF4444';
                color = '#991B1B';
              }
            }

            return (
              <button
                key={index}
                onClick={() => handleAnswerSelect(option)}
                disabled={selectedAnswer !== null}
                style={{
                  padding: '1.25rem',
                  backgroundColor,
                  border: `2px solid ${borderColor}`,
                  borderRadius: '0.75rem',
                  fontSize: '1.1rem',
                  fontWeight: '500',
                  color,
                  cursor: selectedAnswer ? 'default' : 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.2s',
                  position: 'relative'
                }}
                onMouseEnter={(e) => {
                  if (!selectedAnswer) {
                    e.currentTarget.style.borderColor = '#D97706';
                    e.currentTarget.style.backgroundColor = '#FEF3C7';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!selectedAnswer) {
                    e.currentTarget.style.borderColor = '#D1D5DB';
                    e.currentTarget.style.backgroundColor = '#F3F4F6';
                  }
                }}
              >
                <span style={{ marginRight: '1rem', fontWeight: 'bold' }}>
                  {String.fromCharCode(65 + index)}.
                </span>
                {option}
                {showResult && isCorrect && (
                  <span style={{
                    position: 'absolute',
                    right: '1rem',
                    fontSize: '1.5rem'
                  }}>
                    ✅
                  </span>
                )}
                {showResult && isSelected && !isCorrect && (
                  <span style={{
                    position: 'absolute',
                    right: '1rem',
                    fontSize: '1.5rem'
                  }}>
                    ❌
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Explanation */}
        {showExplanation && currentQ.explanation && (
          <div style={{
            marginTop: '1.5rem',
            padding: '1rem',
            backgroundColor: '#EFF6FF',
            borderLeft: '4px solid #3B82F6',
            borderRadius: '0.5rem'
          }}>
            <div style={{
              fontSize: '0.875rem',
              fontWeight: '600',
              color: '#1E40AF',
              marginBottom: '0.5rem'
            }}>
              💡 Explanation
            </div>
            <div style={{
              fontSize: '0.95rem',
              color: '#1E3A8A'
            }}>
              {currentQ.explanation}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// 🆕 ENHANCED: More fallback questions for standalone games
function getFallbackQuestions() {
  return [
    {
      id: 1,
      question: 'What is the main ingredient in coffee?',
      options: ['Coffee beans', 'Tea leaves', 'Cocoa beans', 'Sugar'],
      correctAnswer: 'Coffee beans',
      explanation: 'Coffee is made from roasted coffee beans, which are actually seeds from coffee cherries!'
    },
    {
      id: 2,
      question: 'Which brewing method uses pressure to extract coffee?',
      options: ['Espresso', 'Pour over', 'French press', 'Cold brew'],
      correctAnswer: 'Espresso',
      explanation: 'Espresso machines use high pressure (9 bars) to force hot water through finely-ground coffee!'
    },
    {
      id: 3,
      question: 'What does "latte" mean in Italian?',
      options: ['Milk', 'Coffee', 'Foam', 'Strong'],
      correctAnswer: 'Milk',
      explanation: 'Latte means milk in Italian - caffè latte literally translates to "coffee with milk"!'
    },
    {
      id: 4,
      question: 'Which country is the largest producer of coffee?',
      options: ['Brazil', 'Colombia', 'Vietnam', 'Ethiopia'],
      correctAnswer: 'Brazil',
      explanation: 'Brazil produces about one-third of the world\'s coffee supply!'
    },
    {
      id: 5,
      question: 'What is a "shot" of espresso?',
      options: ['1 ounce', '2 ounces', '4 ounces', '6 ounces'],
      correctAnswer: '1 ounce',
      explanation: 'A single shot of espresso is approximately 1 ounce (30ml) of concentrated coffee!'
    }
  ];
}