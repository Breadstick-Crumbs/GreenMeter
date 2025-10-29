#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🌱 Setting up Green Meter App...\n');

// Check if package.json exists
if (!fs.existsSync('package.json')) {
  console.error('❌ package.json not found. Please run this script from the project root.');
  process.exit(1);
}

console.log('✅ Project structure looks good!');
console.log('\n📋 Next steps:');
console.log('1. Run: npm install');
console.log('2. Run: npm run dev');
console.log('3. Open: http://localhost:3000');
console.log('\n🎯 The app will automatically calculate emissions as you type!');
console.log('\n📊 Features ready:');
console.log('   • Real-time emission calculations');
console.log('   • AI-powered optimization toggle');
console.log('   • Interactive pie and bar charts');
console.log('   • Responsive design');
console.log('   • Green theme styling');
console.log('\n🚀 Ready for the 5th COE STEM AI Challenge!');
