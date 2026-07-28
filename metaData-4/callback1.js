// Nodejs file system : metadata
// purpose: Changes file permissions
// Style:  callback function

const fs = require('fs');
// remember:  undefined

fs.chmod('nuxt.txt','0o644',console.log)
