// Nodejs file system : metadata
// purpose: Changes file permissions
// Style:  asyncronus function with async/await



const fs = require('fs').promises;

async function infoF() {
    await fs.chmod('one.txt',0o600)



}
// remember: file not run

//infoF()

//console.log(infoF())
// remember: Promise { <pending> }