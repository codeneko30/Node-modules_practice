// Nodejs file system: Directory Operations
// porpuse: Reads directory contents এটি একটি ডিরেক্টরির ভিতরের সব ফাইল এবং ফোল্ডারের নাম পড়ে (read করে) এবং একটি অ্যারে হিসেবে রিটার্ন করে।
// Style: async/await


const fs = require('fs/promises');

async function readDir() {
  try {
    const files = await fs.readdir('./folder');
    console.log('directory files:', files);
  } 
  catch (err) {
    console.error('directory is problem:', err);
  }
}

readDir();
