// Nodejs file system : metadata
// purpose: Checks file accessibility কোনো ফাইল পাঠযোগ্য (readable), লেখাযোগ্য (writable), এক্সিকিউটেবল (executable) কিনা, সেটা পরীক্ষা করা।

// Style:  Asyncronus function with async/await



const fs = require('fs');
const fsp = fs.promises;

async function mewT() {
    await fsp.access('mew.txt',fs.constants.W_OK)



}
// remember: code not run এই কোডে এখন syntax ভুল নেই, এবং এটি ঠিকভাবে লিখা হয়েছে — তবে একটি গুরুত্বপূর্ণ জিনিস বাদ পড়েছে: error handling।

//mewT()

// remember:  Promise { <pending> }

console.log(mewT())
