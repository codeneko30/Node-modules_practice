// Nodejs file system : metadata
// purpose: Checks file accessibility কোনো ফাইল পাঠযোগ্য (readable), লেখাযোগ্য (writable), এক্সিকিউটেবল (executable) কিনা, সেটা পরীক্ষা করা।

// Style:  callback function

const fs = require('fs');
// remember: null এটি সিনট্যাক্স অনুযায়ী ভুল না, কিন্তু ব্যবহারে সমস্যা আছে।
fs.access('hello.txt',fs.constants.F_OK,console.log)
