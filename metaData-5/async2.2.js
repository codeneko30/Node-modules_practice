// Nodejs file system : metadata
// purpose: Checks file accessibility কোনো ফাইল পাঠযোগ্য (readable), লেখাযোগ্য (writable), এক্সিকিউটেবল (executable) কিনা, সেটা পরীক্ষা করা।

// Style:  Asyncronus function with async/await



const fs = require('fs');
const fsp = fs.promises;

async function mojo() {

    try {
        const man = await fsp.access('mom.txt', fs.constants.W_OK)
        console.log(man)

    }
    catch(err){
        console.error(err)
    }


}
// remeber: null
mojo()