// Nodejs file system : metadata
// purpose:  Deletes a file
// Style:  callback function

const fs = require('fs');

fs.unlink('next.txt', () =>  {
    // remember: file does not show
    console.log('file move')
    



})