require("dotenv").config();
const http=require("http");
const fs=require("fs");
const path=require("path");
const url=require("url");
const empRoutes=require("./routes/employees");

const PORT=process.env.PORT||5000;

const setCors=(res)=>{
  res.setHeader("Access-Control-Allow-Origin","*");
  res.setHeader("Access-Control-Allow-Methods","GET,POST,PUT,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers","Content-Type");
};

const serveFile=(filePath,res)=>{
  fs.readFile(filePath,(err,data)=>{
    if(err){
      res.writeHead(404,{"Content-Type":"text/plain"});
      return res.end("Not Found");
    }
    const ext=path.extname(filePath);
    let type="text/html";
    if(ext===".js") type="text/javascript";
    if(ext===".css") type="text/css";
    if(ext===".json") type="application/json";

    res.writeHead(200,{"Content-Type":type});
    res.end(data);
  });
};

const server=http.createServer((req,res)=>{
  setCors(res);

  if(req.method==="OPTIONS"){
    res.writeHead(204);
    return res.end();
  }

  const parsedUrl=url.parse(req.url,true);
  const pathName=parsedUrl.pathname;

  if(pathName.startsWith("/api/employees")){
    req.url=pathName.replace("/api","");
    return empRoutes(req,res);
  }

  if(process.env.NODE_ENV==="production"){
    let fPath=path.join(
      __dirname, 
      "../frontend/build",
      pathName==="/"?"index.html":pathName
    );

    if(!fs.existsSync(fPath)){
      fPath=path.join(__dirname,"../frontend/build","index.html");
    }
    return serveFile(fPath,res);
  }

  res.writeHead(200,{"Content-Type":"text/plain"});
  res.end("Server running");
});

server.listen(PORT,()=>{
  console.log(`Server running on http://localhost:${PORT}`);
});
