const {readFileSync, writeFileSync} = require('fs')
const first =readFileSync('./content/sub/frist.txt','utf8');
const second =readFileSync('./content/sub/test.txt','utf8');
console.log(first,second)
writeFileSync('./content/result-sync.txt',`Here is the result ${first},${second}`)
