// Nodejs file system :Stream-Based Operations (for large files)
// porpuse: Writable Stream হল এমন একটি stream যেখানে আপনি ধাপে ধাপে ডেটা লিখতে পারেন — যেমন ফাইলে লেখা, নেটওয়ার্কে পাঠানো, বা অন্য কোনো output ডিভাইসে পাঠানো।

// Style: callback function

const fs = require('fs');

const writeStream = fs.createWriteStream('home.txt');

writeStream.write('Hello, ');
writeStream.write('this is written using stream.\n');

writeStream.end(); // লেখা শেষ
