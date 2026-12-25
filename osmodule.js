const os = require('node:os');
const { release } = require('node:process');
console.log(os.freemem())
console.log(os.homedir())
console.log(os.hostname())
console.log(os.release())
console.log(os.type())