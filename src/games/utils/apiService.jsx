// src/utils/apiService.jsx
const API_URL = 'http://localhost:5001/api';

export const gameAPI = {
  // Generate AI quiz questions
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

// Export existing APIs as well
export const feedbackAPI = {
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

  getFeedback: async () => {
    try {
      const response = await fetch(`${API_URL}/feedback`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching feedback:', error);
      return { success: false, error: 'Failed to fetch feedback' };
    }
  }
};

export const passportAPI = {
  getPassport: async (userId) => {
    try {
      const response = await fetch(`${API_URL}/passport/${userId}`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching passport:', error);
      return { success: false, error: 'Failed to fetch passport' };
    }
  },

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