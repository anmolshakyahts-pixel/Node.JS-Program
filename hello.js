const fs = require('fs');

fs.writeFile('test.txt', 'hello world', (err) => {
  if (err) {
    console.error('Error writing to the file:', err);
    return;
  }
  console.log('Data written to file successfully.');
});