// Nodejs file system : reading file
// Style: (commonjs style)  Synchronous Function 


const fs = require('fs');

const news = fs.readFileSync('one.txt', 'utf8',)
console.log(news)
