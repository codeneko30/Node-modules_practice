// Nodejs file system : metadata
// purpose: Changes file permissions
// Style:  callback function

const fs = require('fs');
fs.chmod('next.txt',0o644, () => {


    console.log('file succes')






})