const app = require('./src/app');
const port = 5000;
 

// server start
app.listen(port, (err)=> {

    if(!err){
        console.log("server is running on port",port);
    }else{
        console.log(err);
    }
});