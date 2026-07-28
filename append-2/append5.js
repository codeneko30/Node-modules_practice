// Nodejs file system : Append file
//  Style: (commonjs style)  Asynchronous Function async/await


const fs = require('fs/promises');

async function momTxt() {
    try{
        const mom = await fs.appendFile('mom.txt','mama\n')
        console.log('succes',mom)
    }
    catch(err){
        console.log('file nunsave',err)
    }
    
}
// remember: it is result undefiend
momTxt()