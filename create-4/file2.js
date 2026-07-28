// Nodejs file system : create new file & write

// Style: (commonjs style)  Synchronous functio

const fs = require('fs');
const momo = fs.writeFileSync('momo.txt','mango is popular')
// remember: it is result  undefind
console.log(momo)