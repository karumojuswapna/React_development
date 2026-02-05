// let username= 'swapna'
// console.log(username)

const http = require("http");
function handleRequest(request, response) {
  //server data should be handled
  if (request.url === "/currenttime") {
    response.statusCode = 200;
    response.end("<h1>" + new Date().toISOString() + "</h1>");
  } else if (request.url === "/about") {
    response.statusCode = 200;
    response.end("<h1>Hello World!</h1>");
  }
  else{
    response.statusCode= 404;
    response.end('<h1> Url Not Found</h1>');
  }
}

const server = http.createServer(handleRequest); //to connect with server

server.listen(3000, ()=>{
    console.log("server running at http://localhost:3000");
});
