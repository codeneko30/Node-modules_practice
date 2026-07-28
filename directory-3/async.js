// Nodejs file system: Directory Operations
// porpuse: Removes a directory (must be empty) একটি ফাঁকা ডিরেক্টরি মুছে ফেলার জন্য ব্যবহৃত হয়।
//যদি ডিরেক্টরির ভিতরে কিছু থাকে, এটি error (ত্রুটি) দেয়।
// Style: async/await function

const fs = require('fs/promises');

async function removeF() {
  try {
    await fs.rmdir('./example');
    console.log('directory remove succes');
  } 
  catch (err) {
    console.error('directory remove unsucces:', err);
  }
}

removeF();

