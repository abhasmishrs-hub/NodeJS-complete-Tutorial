const fs = require('fs');
//fs.writeFile("file.txt2","this is a data",()=>{
    //console.log("written to the file")
///});
b=fs.writeFileSync("file.txt2","hello sir ji");
console.log(b);
console.log("finished reading file");
