// Nodejs file system : metadata
// purpose: Checks file accessibility কোনো ফাইল পাঠযোগ্য (readable), লেখাযোগ্য (writable), এক্সিকিউটেবল (executable) কিনা, সেটা পরীক্ষা করা।

// Style:  callback function

const fs = require('fs');
fs.access('momo.txt',fs.constants.R_OK, () => {
    console.log('done')



})