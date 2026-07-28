// Nodejs file system :Stream-Based Operations (for large files)

// purpose: Creates a readable stream  Node.js এর একটি মেথড যা ফাইল থেকে ডেটা পড়ার জন্য রিডেবল স্ট্রিম তৈরি করে।

//এর মানে কি?

//বড় বড় ফাইল একবারে পুরোটা মেমরিতে লোড না করে, ধীরে ধীরে ছোট ছোট অংশে (chunk এ) পড়ে নিয়ে কাজ করে।

//এটা মেমরি সাশ্রয় করে এবং বড় ফাইলের জন্য পারফরম্যান্স ভালো হয়।
// Style: calback function

const fs = require('fs');  // (text read)

// 64KB এর chunk নিয়ে stream তৈরি করা (ডিফল্ট)
const readStream = fs.createReadStream('home.txt', { encoding: 'utf8' });

// যখন chunk আসে তখন event ফায়ার হয়
readStream.on('data', (chunk) => {
  console.log('Chunk received:', chunk);
  // আপনি এখানে chunk নিয়ে কাজ করতে পারেন, যেমন প্রিন্ট, প্রসেস, বা অন্য ফাইলে লেখা
});

// ফাইল পড়া শেষ হলে
readStream.on('end', (end) => {
  console.log('Finished reading file.',end );
});

// কোন ত্রুটি হলে
readStream.on('error', (err) => {
  console.error('Error reading file:', err);
});
