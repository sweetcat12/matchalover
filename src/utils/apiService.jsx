// src/utils/apiService.jsx
const API_URL = 'http://localhost:5001/api';

export const gameAPI = {
  // Generate AI quiz questions (for review-based games)
  generateQuiz: async (productId, userId, rating, comment) => {
    try {
      const response = await fetch(`${API_URL}/games/quiz/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, userId, rating, comment })
      });
      return await response.json();
    } catch (error) {
      console.error('Error generating quiz:', error);
      return { success: false, error: 'Failed to generate quiz' };
    }
  },

  // Generate random quiz (for standalone games)
  generateRandomQuiz: async (userId) => {
    try {
      const response = await fetch(`${API_URL}/games/quiz/random`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId })
      });
      return await response.json();
    } catch (error) {
      console.error('Error generating random quiz:', error);
      return { success: false, error: 'Failed to generate quiz' };
    }
  },

  // Submit game result
  submitGame: async (gameData) => {
    try {
      const response = await fetch(`${API_URL}/games/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(gameData)
      });
      return await response.json();
    } catch (error) {
      console.error('Error submitting game:', error);
      return { success: false, error: 'Failed to submit game' };
    }
  },

  // Get user game stats
  getUserStats: async (userId) => {
    try {
      const response = await fetch(`${API_URL}/games/stats/${userId}`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching stats:', error);
      return { success: false, error: 'Failed to fetch stats' };
    }
  },

  // Check if user can play game
  canPlayGame: async (userId) => {
    try {
      const response = await fetch(`${API_URL}/games/can-play/${userId}`);
      return await response.json();
    } catch (error) {
      console.error('Error checking play status:', error);
      return { success: false, error: 'Failed to check play status' };
    }
  },

  // Get leaderboard
  getLeaderboard: async (period = 'alltime') => {
    try {
      const response = await fetch(`${API_URL}/games/leaderboard/${period}`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
      return { success: false, error: 'Failed to fetch leaderboard' };
    }
  }
};

export const feedbackAPI = {
  // Submit feedback
  submitFeedback: async (feedbackData) => {
    try {
      const response = await fetch(`${API_URL}/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(feedbackData)
      });
      return await response.json();
    } catch (error) {
      console.error('Error submitting feedback:', error);
      return { success: false, error: 'Failed to submit feedback' };
    }
  },

  // Get all feedback (admin)
  getFeedback: async () => {
    try {
      const response = await fetch(`${API_URL}/feedback`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching feedback:', error);
      return { success: false, error: 'Failed to fetch feedback' };
    }
  },

  // Get user's reviewed products (✅ NEW - FIXES 404)
  getUserProducts: async (userId) => {
    try {
      const response = await fetch(`${API_URL}/feedback/user/${userId}`);
      
      // Check response status
      if (!response.ok) {
        throw new Error(`API returned status ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching user products:', error);
      return { success: false, error: 'Failed to fetch user products', data: [] };
    }
  },

  // Get product feedback
  getProductFeedback: async (productId) => {
    try {
      const response = await fetch(`${API_URL}/feedback/product/${productId}`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching product feedback:', error);
      return { success: false, error: 'Failed to fetch product feedback' };
    }
  },

  // Get product review summary
  getProductSummary: async (productId) => {
    try {
      const response = await fetch(`${API_URL}/feedback/product/${productId}/summary`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching product summary:', error);
      return { success: false, error: 'Failed to fetch product summary' };
    }
  }
};

export const passportAPI = {
  // Get passport data
  getPassport: async (userId) => {
    try {
      const response = await fetch(`${API_URL}/passport/${userId}`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching passport:', error);
      return { success: false, error: 'Failed to fetch passport' };
    }
  },

  // Get leaderboard
  getLeaderboard: async () => {
    try {
      const response = await fetch(`${API_URL}/passport/leaderboard/top`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
      return { success: false, error: 'Failed to fetch leaderboard' };
    }
  }
};