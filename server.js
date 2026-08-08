import http from 'node:http';
//arrow function
http.createServer(() => {

    console.log(`Knockin on the door `);

}).listen(3000);
