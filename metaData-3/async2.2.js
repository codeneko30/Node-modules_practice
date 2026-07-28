// Nodejs file system : metadata
// purpose:  Deletes a file
// Style: asyncronus  function with async/await


const fs = require('fs').promises;

async function bullF() {

    try{
        const news = fs.unlink('anim.txt')
    console.log(news)

    }
    catch(err){
        console.error('unsave',err)
    }


}
// remember: Promise { <pending> }
bullF()
