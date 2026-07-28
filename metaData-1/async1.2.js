// Nodejs file system : metadata

// purpose: Metadata includes things like: File size, Creation date, Last modified date, File type (e.g., .txt, .jpg), Permissions (who can read/write the file)

// Style: asuncronus  function with async/await

const fs = require('fs').promises;

async function getState() {
    try{
        await fs.stat('c.txt')
        console.log('save')
    }

    catch(err){
        console.log('unsave',err)
    }

    // remember: this is not result
}
getState()