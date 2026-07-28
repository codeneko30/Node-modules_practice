// 🔹 Pipe দিয়ে ফাইল কপি করার মূল ধারণা:
//একটা Readable Stream তৈরি করা হয় — যা মূল (source) ফাইল থেকে ডেটা পড়ে।

//একটা Writable Stream তৈরি করা হয় — যা ডেটা গন্তব্য (destination) ফাইলে লেখে।

//pipe() দিয়ে Readable Stream এর ডেটা সরাসরি Writable Stream এ পাঠানো হয়।

//এটা অনেক দ্রুত এবং মেমরি-বান্ধব উপায়, কারণ পুরো ফাইল মেমরিতে না নিয়ে chunk-by-chunk কাজ করে।
// Style: callback function 

const fs = require('fs');

const readStream = fs.createReadStream('read.txt');
const writeStream = fs.createWriteStream('write.txt');

readStream.pipe(writeStream);
