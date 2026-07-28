// Nodejs file system : create new file & write 

// Style: (commonjs style)  IIFE // Immediately Invoked Function Expression  ( Asynchronous )

import { writeFile } from 'fs/promises';               //  (it is for just Bunjs)
// import { writeFile } from 'fs/promises';    (it is for Nodejs)


( async() => {
    await writeFile('xyz.js', 'hello istanbul')

    console.log('file complet')



})()