// backend/utils/aiQuizGenerator.js
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.VITE_GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

/**
 * 🆕 Generate random coffee trivia questions (for standalone games)
 */
async function generateRandomCoffeeQuiz(userLevel = 'beginner') {
  try {
    const topics = [
      'coffee brewing methods',
      'coffee bean origins',
      'espresso drinks',
      'coffee history',
      'barista techniques',
      'coffee culture around the world',
      'coffee roasting',
      'latte art',
      'coffee shop etiquette',
      'specialty coffee drinks'
    ];
    
    // Pick 3 random topics for variety
    const selectedTopics = shuffleArray(topics).slice(0, 3);
    
    const difficultyGuide = {
      beginner: 'Simple, educational questions that a coffee enthusiast would enjoy',
      regular: 'Moderate difficulty mixing knowledge and interesting trivia',
      expert: 'Challenging questions that test deep coffee expertise'
    };

    const prompt = `
You are a fun coffee quiz master for "CoffeePlease" cafe. Generate 3 UNIQUE and engaging multiple-choice coffee questions.

DIFFICULTY LEVEL: ${userLevel}
- ${difficultyGuide[userLevel]}

TOPICS TO COVER (one question per topic):
1. ${selectedTopics[0]}
2. ${selectedTopics[1]}
3. ${selectedTopics[2]}

RULES:
- Questions must be about coffee, coffee drinks, or cafe culture
- Make them FUN and educational
- Avoid repetitive questions
- Include interesting facts in explanations
- Use clear, concise language
- Each question should have 4 plausible options

FORMAT YOUR RESPONSE AS VALID JSON:
{
  "questions": [
    {
      "id": 1,
      "question": "Question text here?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": "Exact text of correct option",
      "explanation": "Interesting fact about why this is correct (keep it brief and fun)"
    },
    {
      "id": 2,
      "question": "...",
      "options": ["...", "...", "...", "..."],
      "correctAnswer": "...",
      "explanation": "..."
    },
    {
      "id": 3,
      "question": "...",
      "options": ["...", "...", "...", "..."],
      "correctAnswer": "...",
      "explanation": "..."
    }
  ]
}

Make it engaging and fun! 🎮☕
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Parse AI response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Invalid AI response format');
    }
    
    const parsedData = JSON.parse(jsonMatch[0]);
    
    // Validate structure
    if (!parsedData.questions || parsedData.questions.length < 3) {
      throw new Error('Insufficient questions generated');
    }
    
    // Shuffle options for each question
    const shuffledQuestions = parsedData.questions.slice(0, 3).map(q => ({
      ...q,
      options: shuffleArray(q.options)
    }));
    
    return {
      success: true,
      questions: shuffledQuestions,
      generatedBy: 'Gemini AI',
      difficulty: userLevel,
      topics: selectedTopics,
      timestamp: new Date()
    };
    
  } catch (error) {
    console.error('AI Quiz Generation Error:', error);
    
    // Fallback to random static questions
    return generateRandomFallbackQuestions(userLevel);
  }
}

/**
 * Generate AI-powered quiz questions based on product and user context
 */
async function generateQuizQuestions(product, userReview, userLevel = 'beginner') {
  try {
    const prompt = `
You are a fun coffee quiz master for "CoffeePlease" cafe. Generate 3 engaging multiple-choice questions.

CONTEXT:
- Product: ${product.name}
- Category: ${product.category}
- User's Review: "${userReview.comment || 'No comment'}"
- User's Rating: ${userReview.rating}/5 stars
- User Level: ${userLevel}

REQUIREMENTS:
1. Question 1: About the specific product they just reviewed (easy identification)
2. Question 2: About coffee knowledge related to this drink category (medium difficulty)
3. Question 3: Fun coffee trivia or cafe-specific question (varies by level)

For ${userLevel} level:
- beginner: Simple, educational questions
- regular: Mix of knowledge and trivia
- expert: Challenging coffee expertise questions

FORMAT YOUR RESPONSE AS VALID JSON:
{
  "questions": [
    {
      "id": 1,
      "question": "Question text here?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": "Exact text of correct option",
      "explanation": "Why this is correct (1 sentence)"
    }
  ]
}

Make questions engaging, educational, and fun! Use emojis sparingly.
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Parse AI response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Invalid AI response format');
    }
    
    const parsedData = JSON.parse(jsonMatch[0]);
    
    // Validate structure
    if (!parsedData.questions || parsedData.questions.length < 3) {
      throw new Error('Insufficient questions generated');
    }
    
    return {
      success: true,
      questions: parsedData.questions.slice(0, 3),
      generatedBy: 'Gemini AI',
      timestamp: new Date()
    };
    
  } catch (error) {
    console.error('AI Quiz Generation Error:', error);
    
    // Fallback to static questions
    return generateFallbackQuestions(product);
  }
}

/**
 * 🆕 Random fallback questions pool (larger variety)
 */
function generateRandomFallbackQuestions(userLevel) {
  const allQuestions = [
    {
      id: 1,
      question: 'What is the main ingredient in coffee?',
      options: ['Coffee beans', 'Tea leaves', 'Cocoa beans', 'Sugar'],
      correctAnswer: 'Coffee beans',
      explanation: 'Coffee is made from roasted coffee beans, which are actually seeds!'
    },
    {
      id: 2,
      question: 'Which brewing method uses high pressure?',
      options: ['Espresso', 'Pour over', 'French press', 'Cold brew'],
      correctAnswer: 'Espresso',
      explanation: 'Espresso machines use 9 bars of pressure to extract coffee!'
    },
    {
      id: 3,
      question: 'What does "latte" mean in Italian?',
      options: ['Milk', 'Coffee', 'Foam', 'Strong'],
      correctAnswer: 'Milk',
      explanation: 'Latte means milk - caffè latte is literally "coffee with milk"!'
    },
    {
      id: 4,
      question: 'Which country is the largest coffee producer?',
      options: ['Brazil', 'Colombia', 'Vietnam', 'Ethiopia'],
      correctAnswer: 'Brazil',
      explanation: 'Brazil produces about one-third of the world\'s coffee!'
    },
    {
      id: 5,
      question: 'How much is a single shot of espresso?',
      options: ['1 ounce', '2 ounces', '4 ounces', '6 ounces'],
      correctAnswer: '1 ounce',
      explanation: 'A single shot is approximately 1 ounce (30ml) of espresso!'
    },
    {
      id: 6,
      question: 'What gives coffee its bitter taste?',
      options: ['Caffeine', 'Sugar', 'Milk', 'Water'],
      correctAnswer: 'Caffeine',
      explanation: 'Caffeine is naturally bitter, giving coffee its characteristic taste!'
    },
    {
      id: 7,
      question: 'Which coffee drink has the most milk?',
      options: ['Latte', 'Americano', 'Espresso', 'Macchiato'],
      correctAnswer: 'Latte',
      explanation: 'A latte typically has 2/3 steamed milk and 1/3 espresso!'
    },
    {
      id: 8,
      question: 'What is cold brew coffee?',
      options: ['Coffee steeped in cold water', 'Iced hot coffee', 'Frozen coffee', 'Blended ice coffee'],
      correctAnswer: 'Coffee steeped in cold water',
      explanation: 'Cold brew steeps for 12-24 hours in cold water for smooth flavor!'
    },
    {
      id: 9,
      question: 'Where did coffee originate?',
      options: ['Ethiopia', 'Italy', 'Brazil', 'Turkey'],
      correctAnswer: 'Ethiopia',
      explanation: 'Coffee was first discovered in Ethiopia centuries ago!'
    },
    {
      id: 10,
      question: 'What is a "flat white"?',
      options: ['Espresso with microfoam', 'Black coffee', 'White chocolate mocha', 'Tea with milk'],
      correctAnswer: 'Espresso with microfoam',
      explanation: 'Flat white is espresso with velvety microfoam milk, less foam than a latte!'
    },
    {
      id: 11,
      question: 'How many coffee beans make one cup?',
      options: ['About 70', 'About 20', 'About 200', 'About 500'],
      correctAnswer: 'About 70',
      explanation: 'It takes approximately 70 roasted beans to make one cup!'
    },
    {
      id: 12,
      question: 'What is the "crema" on espresso?',
      options: ['Golden foam on top', 'Coffee grounds', 'Milk foam', 'Sugar coating'],
      correctAnswer: 'Golden foam on top',
      explanation: 'Crema is the golden foam layer that forms on properly pulled espresso!'
    }
  ];
  
  // Shuffle and pick 3 random questions
  const selectedQuestions = shuffleArray(allQuestions).slice(0, 3).map((q, idx) => ({
    ...q,
    id: idx + 1,
    options: shuffleArray(q.options)
  }));
  
  return {
    success: true,
    questions: selectedQuestions,
    generatedBy: 'fallback',
    difficulty: userLevel,
    timestamp: new Date()
  };
}

/**
 * Fallback questions if AI fails (product-specific)
 */
function generateFallbackQuestions(product) {
  const categoryQuestions = {
    'ICED COFFEE': [
      {
        id: 1,
        question: `Which drink did you just review?`,
        options: [product.name, 'Espresso Shot', 'Hot Chocolate', 'Green Tea'],
        correctAnswer: product.name,
        explanation: 'This is the product you just tried!'
      },
      {
        id: 2,
        question: 'What makes iced coffee different from cold brew?',
        options: [
          'Brewing time and temperature',
          'Type of ice used',
          'Cup size',
          'Milk ratio'
        ],
        correctAnswer: 'Brewing time and temperature',
        explanation: 'Cold brew steeps for 12-24 hours in cold water!'
      },
      {
        id: 3,
        question: 'Which country consumes the most coffee per capita?',
        options: ['Finland', 'USA', 'Brazil', 'Italy'],
        correctAnswer: 'Finland',
        explanation: 'Finns drink an average of 12kg of coffee per person yearly!'
      }
    ],
    'HOT COFFEE': [
      {
        id: 1,
        question: `What category does ${product.name} belong to?`,
        options: ['HOT COFFEE', 'ICED COFFEE', 'BLENDED DRINK', 'NON COFFEE'],
        correctAnswer: 'HOT COFFEE',
        explanation: 'Hot coffee is brewed with hot water and served warm!'
      },
      {
        id: 2,
        question: 'What is the ideal temperature for brewing coffee?',
        options: ['195-205°F', '150-160°F', '212°F (boiling)', '180-190°F'],
        correctAnswer: '195-205°F',
        explanation: 'This temperature range extracts the best flavors!'
      },
      {
        id: 3,
        question: 'How many coffee beans does it take to make one cup?',
        options: ['About 70 beans', 'About 20 beans', 'About 200 beans', 'About 500 beans'],
        correctAnswer: 'About 70 beans',
        explanation: 'Approximately 70 coffee beans make one standard cup!'
      }
    ]
  };

  const questions = categoryQuestions[product.category] || categoryQuestions['HOT COFFEE'];
  
  return {
    success: true,
    questions: shuffleQuestions(questions),
    generatedBy: 'fallback',
    timestamp: new Date()
  };
}

/**
 * Shuffle array helper
 */
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Shuffle questions helper
 */
function shuffleQuestions(questions) {
  return questions.map(q => ({
    ...q,
    options: shuffleArray(q.options)
  }));
}

module.exports = {
  generateQuizQuestions,
  generateRandomCoffeeQuiz  // 🆕 NEW EXPORT
};