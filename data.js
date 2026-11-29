


const fs = require('fs'); 
 // Read JSON data from the file
 fs.readFile('data.json', 'utf8', (err, data) =>
 {
if (err) 
{ 
 console.error("Error reading file:", err);
return;   } 


 
data
const jsonData = JSON.parse(data);




data
console.log(jsonData); 


});


