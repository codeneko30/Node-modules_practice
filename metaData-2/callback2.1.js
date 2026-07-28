// Nodejs file system : metadata
// purpose: file rename
// Style: callback function

const fs = require('fs');
fs.rename( 'sun.txt','moon.txt', () => {

   // remember: file does not show
    console.log('save changes')

})