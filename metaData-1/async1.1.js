// Nodejs file system : metadata

// purpose: Metadata includes things like: File size, Creation date, Last modified date, File type (e.g., .txt, .jpg), Permissions (who can read/write the file)

// Style: asyncronus  function with async/await

const fs = require('fs').promises;

async function getState() {
    await fs.stat('c.txt')

    
}
// remember: code has not Shown

getState()

// remember: Promise { <pending> }

//console.log(getState())


