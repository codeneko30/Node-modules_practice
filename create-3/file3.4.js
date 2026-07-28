



const fs = require('fs/promises');

async function callTxt() {
    try{
        await fs.writeFile('doha.txt','hi doha ')
        console.log('file right')


    }
    catch(err){
        console.log('file is mistake', err)
    }



}
callTxt()

