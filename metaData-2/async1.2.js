// Nodejs file system : metadata
// purpose: file rename
// Style:  asyncronus  function with async/await

const fs = require('fs').promises;

async function renameF() {
   try{
    await fs.rename('like.txt','dislike.txt')
    console.log('change')
   }
   catch(err){
    console.log('not change',err)
   }

 // remember: file does not show
}
renameF()