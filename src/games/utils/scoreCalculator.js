// src/games/utils/scoreCalculator.js
import { POINTS } from './gameConfig';

export function calculateGameScore(gameType, performance, userStreak = 0) {
  const { score, isPerfect, timeLeft, totalTime } = performance;
  
  let points = 0;
  let bonuses = {
    perfectBonus: 0,
    speedBonus: 0,
    streakMultiplier: 1
  };

  // Base points for passing
  if (score >= getPassThreshold(gameType)) {
    points = POINTS.BASE_PASS;

    // Perfect score bonus
    if (isPerfect) {
      bonuses.perfectBonus = POINTS.PERFECT_BONUS;
      points += POINTS.PERFECT_BONUS;
    }

    // Speed bonus (finished with 25%+ time remaining)
    const timePercentage = (timeLeft / totalTime) * 100;
    if (timePercentage >= 25) {
      bonuses.speedBonus = POINTS.SPEED_BONUS;
      points += POINTS.SPEED_BONUS;
    }

    // Streak multiplier
    if (userStreak >= 7) {
      bonuses.streakMultiplier = POINTS.STREAK_MULTIPLIERS[7];
    } else if (userStreak >= 3) {
      bonuses.streakMultiplier = POINTS.STREAK_MULTIPLIERS[3];
    }

    points = Math.floor(points * bonuses.streakMultiplier);
  }

  return {
    totalPoints: points,
    bonuses,
    breakdown: {
      base: POINTS.BASE_PASS,
      perfect: bonuses.perfectBonus,
      speed: bonuses.speedBonus,
      multiplier: `x${bonuses.streakMultiplier}`
    }
  };
}

function getPassThreshold(gameType) {
  switch (gameType) {
    case 'memory':
      return 50; // 50% of pairs matched
    case 'bean-catcher':
      return 10; // 10 beans caught
    case 'quiz':
      return 2; // 2 out of 3 correct
    default:
      return 50;
  }
}

export function formatPoints(points) {
  return `+${points}`;
}

export function getPerformanceMessage(points, bonuses) {
  if (bonuses.perfectBonus > 0 && bonuses.speedBonus > 0) {
    return '🔥 LEGENDARY! Perfect & Fast!';
  }
  if (bonuses.perfectBonus > 0) {
    return '⭐ PERFECT SCORE!';
  }
  if (bonuses.speedBonus > 0) {
    return '⚡ SPEED DEMON!';
  }
  if (points >= POINTS.BASE_PASS) {
    return '✅ Great Job!';
  }
  return '💪 Keep Trying!';
}