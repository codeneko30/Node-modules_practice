// Nodejs file system : metadata
// purpose: file rename
// Style:  asyncronus  function with async/await

const fs = require('fs').promises;

async function rename() {
    await fs.rename('cold.txt','hot.txt')


}
// remember: not run

//rename()
console.log(rename())
