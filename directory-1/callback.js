// Nodejs file system: Directory Operations
// porpuse:  Creates a directory হলো Node.js-এর একটি ফাংশন যা নতুন একটি ডিরেক্টরি (ফোল্ডার) তৈরি করে। 
// Style: callback function

const fs = require('fs');

fs.mkdir('testFolder', (err) => {
  if (err) {
    console.error('Folder is problem:', err);
  } 
  else {
    console.log('Folder is succes');
  }
});
