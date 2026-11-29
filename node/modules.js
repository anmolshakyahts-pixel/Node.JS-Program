//CpmmonJS ,every file is module
//Modules-  encapsulated Code

const names = require('./4.names');
const sayHi =require('./5.utils')
const data = require('./6-alternative-flavore')
require('./7-mind-grenade')
console.log(names)
console.log(data)
sayHi('Anmol')
sayHi(names.john)
sayHi(names.peter)
