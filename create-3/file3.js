// Nodejs file system : create new file & write

// Style: (commonjs style)  named function ( with async )  - Asynchronous



import { writeFile } from 'fs/promises';               //  (it is for just Bunjs)
// import { writeFile } from 'fs/promises';    (it is for Nodejs)

async function file() {
    await writeFile('mn.txt', 'hello chita , no chita no life')

    



}

//file()
console.log(file())
