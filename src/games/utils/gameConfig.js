// src/games/utils/gameConfig.js

export const GAME_TYPES = {
  MEMORY: 'memory',
  BEAN_CATCHER: 'bean-catcher',
  QUIZ: 'quiz'
};

export const DIFFICULTY_SETTINGS = {
  beginner: {
    memory: {
      pairs: 4,
      timeLimit: 40,
      passThreshold: 3
    },
    beanCatcher: {
      targetScore: 10,
      timeLimit: 25,
      fallSpeed: 2
    },
    quiz: {
      questionsToPass: 2,
      timePerQuestion: 15
    }
  },
  regular: {
    memory: {
      pairs: 6,
      timeLimit: 30,
      passThreshold: 5
    },
    beanCatcher: {
      targetScore: 15,
      timeLimit: 20,
      fallSpeed: 3
    },
    quiz: {
      questionsToPass: 2,
      timePerQuestion: 12
    }
  },
  expert: {
    memory: {
      pairs: 8,
      timeLimit: 25,
      passThreshold: 7
    },
    beanCatcher: {
      targetScore: 20,
      timeLimit: 18,
      fallSpeed: 4
    },
    quiz: {
      questionsToPass: 3,
      timePerQuestion: 10
    }
  }
};

export const POINTS = {
  BASE_PASS: 10,
  PERFECT_BONUS: 5,
  SPEED_BONUS: 3,
  STREAK_MULTIPLIERS: {
    3: 2,
    7: 3
  }
};

export const GAME_ITEMS = {
  memory: [
    { id: 1, emoji: '☕', name: 'Coffee' },
    { id: 2, emoji: '🥐', name: 'Croissant' },
    { id: 3, emoji: '🍪', name: 'Cookie' },
    { id: 4, emoji: '🧁', name: 'Cupcake' },
    { id: 5, emoji: '🥤', name: 'Iced Drink' },
    { id: 6, emoji: '🫘', name: 'Beans' },
    { id: 7, emoji: '🥛', name: 'Milk' },
    { id: 8, emoji: '🍰', name: 'Cake' }
  ],
  beanCatcher: {
    good: '🫘',
    bad: '🔥',
    cup: '☕'
  }
};

export const SOUNDS = {
  COIN: '/sounds/coin.mp3',
  SUCCESS: '/sounds/success.mp3',
  FAIL: '/sounds/fail.mp3',
  TICK: '/sounds/tick.mp3'
};