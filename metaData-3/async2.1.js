// Nodejs file system : metadata
// purpose:  Deletes a file
// Style: asyncronus  function with async/await


const fs = require('fs').promises;

async function bull() {

    const news = fs.unlink('bard.txt')
    console.log(news)



}
//remember: Promise { <pending> }

bull()