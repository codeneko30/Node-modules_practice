// Nodejs file system : Append file
//  Style: (commonjs style)  Asynchronous Function async/await


const fs = require('fs/promises');

async function mayaTxt() {
    const maya = fs.appendFile('maya.txt','hi guyes\n')


    // it is result Promise { <pending> }

    console.log(maya)





}
mayaTxt()