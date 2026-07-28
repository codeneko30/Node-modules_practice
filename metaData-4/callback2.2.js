// Nodejs file system : metadata
// purpose: Changes file permissions
// Style:  callback function





const fs = require('fs');

fs.chmod('example.txt', 0o644, (err) => {
  if (err) {
    console.error('Permission change failed:', err);
    return;
  }
  console.log('Permission changed successfully!');
});
