// Nodejs file system : reading file
// Style: (commonjs style)  Asynchronous Function with callback



const fs = require('fs');

fs.readFile('camel.txt', 'utf-8', ( err, data) => {
    if (err) {
        console.log('file is worng:', err)

        return

    }
    console.log('save:',data)


})
