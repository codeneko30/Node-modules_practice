// Nodejs file system : metadata
// purpose: file rename
// Style:  asyncronus  function with async/await

const fs = require('fs').promises;

async function makeF() {
    await fs.rename('cyan.txt','teal.txt')
    console.log('nice file')


}
// remember: not show
makeF()
