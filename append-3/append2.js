// Nodejs file system : Append file
// Style: (commonjs style)  Synchronous functio

const fs = require('fs');
const data = fs.appendFileSync('moon.txt','makka is a big mosjid in the world\n')
// remember: it is result undefined


console.log(data)
