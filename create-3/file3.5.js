






const fs = require('fs/promises');

async function callTxt() {
    try{
        const news =await fs.writeFile('dubai.txt','hi Dubai ')
        // remember: it is undefiend
        console.log('file right',news)


    }
    catch(err){
        console.log('file is mistake', err)
    }



}
callTxt()