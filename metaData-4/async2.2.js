// Nodejs file system : metadata
// purpose: Changes file permissions
// Style:  asyncronus function with async/await



const fs = require('fs').promises;

async function makeF() {
    try{
        const momo = await fs.chmod('see.txt',0o777)
    console.log(momo)

    }
    catch(err){
        console.error(err)
    }
}
// remember: undefined

makeF()