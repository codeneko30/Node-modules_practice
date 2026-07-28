// Nodejs file system : metadata
// purpose:  Deletes a file
// Style: asyncronus  function with async/await


const fs = require('fs').promises;
async function removeF() {
    try{
        await fs.unlink('bun.txt')

        console.log('delet')

    }
    catch(err){
        console.error(err)
    }


}
removeF()