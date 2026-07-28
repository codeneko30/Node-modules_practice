// Nodejs file system : metadata
// purpose:  Deletes a file
// Style: asyncronus  function with async/await


const fs = require('fs').promises;

async function deletF() {
    // ** await fs.unlink('new.txt',)  **
    await fs.unlink('old.txt',)


}
// remember: not run

//** deletF() **

// remember: Promise { <pending> }
console.log(deletF())