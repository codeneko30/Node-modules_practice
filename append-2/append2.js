// Nodejs file system : Append file
//  Style: (commonjs style)  Asynchronous Function async/await


const fs = require('fs/promises');



async function makeInfo() {
    try {
        await fs.appendFile('mini.txt', 'hello brother\n');
        console.log('File updated successfully.');
    } catch (error) {
        console.error('Error writing to file:', error);
    }
}

makeInfo();
