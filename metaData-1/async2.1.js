// Nodejs file system : metadata

// purpose: Metadata includes things like: File size, Creation date, Last modified date, File type (e.g., .txt, .jpg), Permissions (who can read/write the file)

// Style: asuncronus  function with async/await

const fs = require('fs').promises;

async function mojo() {
    const momo = await fs.stat('e.txt')
    console.log(momo)


}
mojo()