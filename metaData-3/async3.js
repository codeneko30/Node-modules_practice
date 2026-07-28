// Nodejs file system : metadata
// purpose:  Deletes a file
// Style: asyncronus  function with async/await


const fs = require('fs').promises;

async function deletOn() {
    
    await fs.unlink('node.txt',)
    console.log('hello')


}
deletOn()
