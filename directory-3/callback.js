// Nodejs file system: Directory Operations
// porpuse: Removes a directory (must be empty) একটি ফাঁকা ডিরেক্টরি মুছে ফেলার জন্য ব্যবহৃত হয়।
//যদি ডিরেক্টরির ভিতরে কিছু থাকে, এটি error (ত্রুটি) দেয়।
// Style: callback function

const fs = require('fs');

fs.rmdir( './home', (err) => {

    if(err){
        console.log('file is problem', err)
    }

    else{
        console.log('file is good')
    }



})