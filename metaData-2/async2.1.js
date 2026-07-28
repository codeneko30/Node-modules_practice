// Nodejs file system : metadata
// purpose: file rename
// Style:  asyncronus  function with async/await

const fs = require('fs').promises;

async function callR() {
    const info = await fs.rename('black.txt','white.txt')
    console.log(info)

}
// remember: undefined


callR()