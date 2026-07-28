// Nodejs file system : Append file
//  Style: (commonjs style)  Asynchronous Function async/await


const fs = require('fs/promises');

async function bdTxt() {
    await fs.appendFile('bangla.txt','bangladesh is our mother land\n')

    console.log('it is file')


}
bdTxt()