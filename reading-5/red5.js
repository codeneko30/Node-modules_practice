// Nodejs file system : reading file

// Style: (commonjs style)   Asynchronous Function with async/await ( named function )





const fs = require('fs/promises');

async function fileExample() {

  const data = await fs.readFile('cow.txt', 'utf-8')
  console.log(data)



}
fileExample()
