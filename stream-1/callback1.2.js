// Nodejs file system :Stream-Based Operations (for large files)

// purpose: Creates a readable stream  Node.js এর একটি মেথড যা ফাইল থেকে ডেটা পড়ার জন্য রিডেবল স্ট্রিম তৈরি করে।

//এর মানে কি?

//বড় বড় ফাইল একবারে পুরোটা মেমরিতে লোড না করে, ধীরে ধীরে ছোট ছোট অংশে (chunk এ) পড়ে নিয়ে কাজ করে।

//এটা মেমরি সাশ্রয় করে এবং বড় ফাইলের জন্য পারফরম্যান্স ভালো হয়।
// Style: calback function


const fs = require('fs');  // (Buffer read)

const stream = fs.createReadStream('long.txt');

stream.on('data', (chunk) => {
  console.log('Read', chunk.length, 'bytes');
});

stream.on('end', () => {
  console.log('Completed reading large file.');
});
