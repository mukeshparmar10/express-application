const express = require('express');
const request = require('request');
const mysql = require('mysql');
const session = require('express-session');

con = mysql.createConnection({
	// host: "localhost",
	// user: "root",
	// password: "",
	// database: "test",
	// port: 3306
	host: process.env.DB_HOST,
	user: process.env.DB_USER,
	password: process.env.DB_PASSWORD,
	database: process.env.DB_DATABASE,
	port: process.env.DB_PORT
});

const app = express();
const filePath = __dirname + "\\views\\";

app.set('view engine','ejs');
app.use(express.json());
app.set('trust proxy', 1) // trust first proxy
app.use(session({
  secret: 'keyboard cat',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: true }
}))

app.get('/',(req,res)=>{
	//res.sendFile(filePath + "\\index.html");
	const data = [{
			name:"Mukesh",
			address:"add1"
		},
		{
			name:"Ved",
			address:"add2"
		}
	];

	console.log("DB_HOST:", process.env.DB_HOST);

	res.render("index",{data:data});
})

app.get('/about',(req,res)=>{
	//res.sendFile(filePath + "\\about.html");
	res.render("about");
})

app.get('/contact',(req,res)=>{
	//res.sendFile(filePath + "\\contact.html");
	res.render("contact");
})

app.get('/gallery',(req,res)=>{
	res.render('gallery');
})

app.get('/data',(req,res)=>{
	con.query("select * from admin_master",function(err,result,column){
		if(err) throw err;
		res.render('data',{result});	
	})	
})

app.post('/data',(req,res)=>{
	con.query("insert into admin_master(username,password) values('"+ req.body.username +"','"+ req.body.password +"')",function(err,result,column){
		if(err) throw err;
		res.send("Done");
	})	
})

app.put('/data',(req,res)=>{
	let query = "update admin_master set Username = '"+ req.body.username +"', Password = '"+ req.body.password +"' where ID = " + req.body.id;
	con.query(query,function(err,result,column){
		if(err) throw err;
		res.send("Done");
	})
})

app.delete('/data/:id',(req,res)=>{
	con.query("delete from admin_master where ID = " + req.params.id ,function(err,result,column){
		if(err) throw err;
		res.send("Done");
	})
})


// app.get('/api',async (req,res)=>{
// 	request('https://jsonplaceholder.typicode.com/albums', await function (error, response, body) {
// 	  if (!error && response.statusCode == 200) {
// 	    //res.render('api',{ data: JSON.stringify(body) });
// 	    res.render('api',{ data: body });
// 	    console.log(body);
// 	  }
// 	})	
// })


app.listen(3000);