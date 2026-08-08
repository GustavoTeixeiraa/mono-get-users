
import http, { STATUS_CODES } from 'node:http';
 const users = [{
    name: "Gustavo",
    email: "email: gustavoteimor@gmail.com",
 }, {
    name:"Laura",
    email: "laura@gmail.com",
 }, {
    name:"miguelgay",
    email:"miguelelinus@gmail.com",
 }];

 JSON.stringify(users);


//arrow function
http.createServer((req, response) => {
    response.writeHead(
        200,
         {"content-type": "application/json"} 
        ); 
    response.end(JSON.stringify(users)); 

}).listen(3000);

