// const http = require("http");

// const server = http.createServer((req, res) => {

//     switch (req.url) {

//         case "/":
//             res.end(<h1>hello world</h1>);
//             break;

//         case "/about":
//             res.end("About Page");
//             break;

//         case "/contact":
//             res.end("Contact Page");
//             break;

//         default:
//             res.end("404 Page Not Found");
//             break;
//     }

// });

// server.listen(3000, () => {
//     console.log("Server is running on port 3000");
// });




const http=require("http");
const fs =require("fs");

const server=http.createServer((req,res)=>{
    
    let path="./views/"
    switch (req.url) {
        case "/":
            path+="home.html";
            break;

            case"/about":
           path+="about.html";
            break;
         
            case"/contact":
             path+="contact.html"
             break;


    
        default:
            path+="error.html";
        break;
    }

     fs.readFile(path,(err,data)=>{
        if (err) {
        console.log(err);
        
            
        } else {
            res.end(data);
            
        }
    });

});

server.listen(3000,()=>{
    console.log("server is running on port  3000");
    



   
});