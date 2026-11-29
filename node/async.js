const {readFile,writeFile} = require('fs')

readFile(`./content/sub/frist.txt`,'utf8',(ess,result)=>{
    if(ess){
        console.log(ess)
        return;
}
console.log(result);
})