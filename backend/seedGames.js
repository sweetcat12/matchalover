require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config');
const { quizQuestions, getQuizStats } = require('./utils/quizGenerator');

// This script is just for verification - quiz questions are already in quizGenerator.js
// Run this to verify your quiz database is ready

const seedGames = async () => {
  try {
    await connectDB();
    console.log('📊 Coffee Quiz Database Check\n');
    
    const stats = getQuizStats();
    
    console.log('✅ Quiz Questions Ready!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`📝 Total Questions: ${stats.totalQuestions}`);
    console.log(`\n📚 By Difficulty:`);
    console.log(`   🟢 Easy: ${stats.byDifficulty.easy}`);
    console.log(`   🟡 Medium: ${stats.byDifficulty.medium}`);
    console.log(`   🔴 Hard: ${stats.byDifficulty.hard}`);
    console.log(`\n🏷️  Categories: ${stats.categories.join(', ')}`);
    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    
    console.log('\n📋 Sample Questions:');
    const sampleQuestions = quizQuestions.slice(0, 3);
    sampleQuestions.forEach((q, i) => {
      console.log(`\n${i + 1}. [${q.difficulty.toUpperCase()}] ${q.question}`);
      q.options.forEach((opt, j) => {
        const isCorrect = j === q.correctAnswer ? ' ✓' : '';
        console.log(`   ${String.fromCharCode(65 + j)}. ${opt}${isCorrect}`);
      });
      console.log(`   💡 ${q.funFact}`);
    });
    
    console.log('\n✨ Quiz system is ready to use!');
    console.log('💡 Questions are generated dynamically in gameController.js\n');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error checking quiz database:', error);
    process.exit(1);
  }
};

// Run the check
seedGames();