// Nodejs file system : metadata
// purpose: Checks file accessibility কোনো ফাইল পাঠযোগ্য (readable), লেখাযোগ্য (writable), এক্সিকিউটেবল (executable) কিনা, সেটা পরীক্ষা করা।

// Style:  callback function

const fs = require('fs');
fs.access('mini.txt',fs.constants.W_OK, (err) => {
    if(err){
        console.log('not find')
    }
    else{
        console.log('find')
    }



})
