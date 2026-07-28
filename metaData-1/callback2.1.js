// Nodejs file system : metadata

// purpose: Metadata includes things like: File size, Creation date, Last modified date, File type (e.g., .txt, .jpg), Permissions (who can read/write the file)

// Style: callback function

const fs = require('fs');

fs.stat( 'b.txt',  () => {

// remember: result do not show
    console.log('success')




})
