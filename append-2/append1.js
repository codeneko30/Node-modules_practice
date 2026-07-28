// Nodejs file system : Append file
//  Style: (commonjs style)  Asynchronous Function async/await

const fs = require('fs/promises');

async function makeInfo() {
    await fs.appendFile('mojo.txt','hello brother\n')

    
}
// remember: it do not show  result

//makeInfo()

console.log(makeInfo())

