// Nodejs file system : reading file

// Style: (commonjs style)   Asynchronous Function with async/await ( named function )

const fs = require('fs/promises');

async function fileTxt() {
    try{
        const info = await fs.readFile('rose.txt', 'utf-8')
        console.log("file corret:",info)
    }

    catch (err){
        console.log('file unsave: ', err)
    }



}

fileTxt()