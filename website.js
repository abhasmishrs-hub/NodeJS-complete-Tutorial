const http=require("http");
const fs = require('fs');
const port=process.env.PORT ||3000 ;
const server =http.createServer((req,res)=>{
    res.statusCode = 200;
    res.setHeader('content-type','text/html')
    console.log(req.url)
    if(req.url=='/'){
        res.end('<h1>this is abhas mishra </h1><p>hey this is the time to rock this world !</p>')
    }
    else if(req.url=='/about'){
        res.end('<h1>about shanu mishra </h1><p>hey shanu this side: !</p>')
    }
    else if(req.url=="/helllo"){
        res.statusCode = 200;
        const data =fs.readFileSync('index.html');
        res.end(data.toString());
    }
    else{
       //es.abhas()
       res.statusCode = 404;
        res.end('<h1>NOT FOUND</h1><p>server not supported</p>')

    }
})
server.listen(port,()=>{
    console.log(`server is listening on port ${port}`);
});