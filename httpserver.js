const http=require("http");
const port=process.env.PORT ||3000 ;
const server =http.createServer((req,res)=>{
    console.log(req.url)
    res.statuscode=200;
    res.setHeader('content-type','text/html')
    res.end('<h1>this is abhas mishra </h1><p>hey this is the time to rock this world !</p>')
})
server.listen(port,()=>{
    console.log(`server is listening on port ${port}`);
});