const mysql=require("mysql2");
const url=require("url");

const db=mysql.createPool({
  host:process.env.DB_HOST||"localhost",
  user:process.env.DB_USER||"root",
  password:process.env.DB_PASSWORD||"1234",
  database:process.env.DB_NAME||"employee_management",
  waitForConnections:true,
  connectionLimit:10,
  queueLimit:0,
});

module.exports=(req,res)=>{
  const parsedUrl=url.parse(req.url,true);
  const path=parsedUrl.pathname;
  const method=req.method;

  res.setHeader("Access-Control-Allow-Origin","*");
  res.setHeader("Access-Control-Allow-Methods","GET,POST,PUT,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers","Content-Type");

  if(method==="OPTIONS"){
    res.writeHead(204);
    return res.end();
  }

  let body="";
  req.on("data",(chunk)=>body+=chunk);
  req.on("end",()=>{
    let data={};
    if(body){
      try{
        data=JSON.parse(body);
      }catch(e){
        res.writeHead(400,{"Content-Type":"application/json"});
        return res.end(JSON.stringify({message:"Invalid JSON"}));
      }
    }

    if(path==="/employees"&&method==="GET"){
      db.query("SELECT * FROM employees ORDER BY id DESC",(err,rows)=>{
        if(err){
          res.writeHead(500,{"Content-Type":"application/json"});
          return res.end(JSON.stringify({message:"Database error"}));
        }
        res.writeHead(200,{"Content-Type":"application/json"});
        return res.end(JSON.stringify(rows));
      });
      return;
    }

    if(path==="/employees"&&method==="POST"){
      const {name,employee_id,department,designation,project,type,status,avatar}=data;
      if(!name||!employee_id||!department||!designation||!type||!status||!avatar){
        res.writeHead(400,{"Content-Type":"application/json"});
        return res.end(JSON.stringify({message:"Missing fields"}));
      }

      const q="INSERT INTO employees (name,employee_id,department,designation,project,type,status,avatar) VALUES (?,?,?,?,?,?,?,?)";
      const vals=[name,employee_id,department,designation,project,type,status,avatar];

      db.query(q,vals,(err,result)=>{
        if(err){
          res.writeHead(500,{"Content-Type":"application/json"});
          return res.end(JSON.stringify({message:"Insert error"}));
        }

        db.query("SELECT * FROM employees WHERE id=?",[result.insertId],(err,newEmp)=>{
          if(err){
            res.writeHead(500,{"Content-Type":"application/json"});
            return res.end(JSON.stringify({message:"Fetch new employee failed"}));
          }
          res.writeHead(201,{"Content-Type":"application/json"});
          return res.end(JSON.stringify(newEmp[0]));
        });
      });
      return;
    }

    if(path.startsWith("/employees/")&&method==="PUT"){
      const id=path.split("/")[2];
      const {name,employee_id,department,designation,project,type,status,avatar}=data;

      const q="UPDATE employees SET name=?,employee_id=?,department=?,designation=?,project=?,type=?,status=?,avatar=? WHERE id=?";
      const vals=[name,employee_id,department,designation,project,type,status,avatar||null,id];

      db.query(q,vals,(err)=>{
        if(err){
          res.writeHead(500,{"Content-Type":"application/json"});
          return res.end(JSON.stringify({message:"Update error"}));
        }

        db.query("SELECT * FROM employees WHERE id=?",[id],(err,emp)=>{
          if(err){
            res.writeHead(500,{"Content-Type":"application/json"});
            return res.end(JSON.stringify({message:"Fetch updated employee failed"}));
          }
          res.writeHead(200,{"Content-Type":"application/json"});
          return res.end(JSON.stringify(emp[0]));
        });
      });
      return;
    }

    if(path.startsWith("/employees/")&&method==="DELETE"){
      const id=path.split("/")[2];
      db.query("DELETE FROM employees WHERE id=?",[id],(err)=>{
        if(err){
          res.writeHead(500,{"Content-Type":"application/json"});
          return res.end(JSON.stringify({message:"Delete error"}));
        }
        res.writeHead(200,{"Content-Type":"application/json"});
        return res.end(JSON.stringify({id}));
      });
      return;
    }

    res.writeHead(404,{"Content-Type":"application/json"});
    res.end(JSON.stringify({message:"Not found"}));
  });
};
