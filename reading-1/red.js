 // Nodejs file system : reading file
 // Style: (commonjs style)  Asynchronous Function with Async/await




const fs = require('fs').promises;

async function hello() {

  const info = await fs.readFile('example.txt','utf-8' )
  console.log(info)



}
hello()









