// Nodejs file system : create new file & write

// Style: (commonjs style)  Synchronous function


const fs = require('fs');

fs.writeFileSync('llama.txt', 'we love Ankara')
console.log('file have done')