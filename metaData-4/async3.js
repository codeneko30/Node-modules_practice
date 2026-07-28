// Nodejs file system : metadata
// purpose: Changes file permissions
// Style:  asyncronus function with async/await



const fs = require('fs').promises;
async function changeF() {
    await fs.chmod('food.txt',0o644)
    console.log('file done')


}
changeF()