// Nodejs file system: Directory Operations
// porpuse: Reads directory contents এটি একটি ডিরেক্টরির ভিতরের সব ফাইল এবং ফোল্ডারের নাম পড়ে (read করে) এবং একটি অ্যারে হিসেবে রিটার্ন করে।
// Style: callback function

const fs = require('fs');

fs.readdir('./myFolder', (err, files) => {
  if (err) {
    console.error('directory is problem:', err);
  } else {
    console.log('directory files:',files);
  }
});
