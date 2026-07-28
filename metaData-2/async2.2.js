// Nodejs file system : metadata
// purpose: file rename
// Style:  asyncronus  function with async/await

const fs = require('fs').promises;

async function call() {
    try{
        const info = await fs.rename('dark.txt','blue.txt')
    console.log(info)
    }

    catch(err) {
        console.log('kichu ekta',err)
    }
}
// remember: undefined


call()