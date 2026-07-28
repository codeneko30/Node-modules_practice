// Nodejs file system : metadata
// purpose: Changes file permissions
// Style:  asyncronus function with async/await



const fs = require('fs').promises;
async function info() {
    try{
        await fs.chmod('two.txt',0o600)
        console.log('succes')
    }
    catch(err){
        console.error('not nul',err)
    }



}
info()
