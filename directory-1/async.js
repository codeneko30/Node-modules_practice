// Nodejs file system: Directory Operations
// porpuse:  Creates a directory হলো Node.js-এর একটি ফাংশন যা নতুন একটি ডিরেক্টরি (ফোল্ডার) তৈরি করে। 
// Style: async/await function

const fs = require('fs/promises');

async function createFolder() {
  try {
    await fs.mkdir('asyncFolder');
    console.log('folder makes');
  }
   catch (err) {
    console.error('folder does not make ', err);
  }
}

createFolder();
