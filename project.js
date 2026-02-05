const http = require("http");

function handleRequest(request, response) {
  response.setHeader("Content-Type", "text/html"); // Important for HTML content

  if (request.url === "/currenttime") {
    response.statusCode = 200;
    response.end(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>Current Time</title>
        <style>
          body { font-family: Arial, sans-serif; text-align: center; margin-top: 50px; }
          h1 { color: darkblue; }
          p { font-size: 1.2em; }
        </style>
      </head>
      <body>
        <h1>Current Time</h1>
        <p>${new Date().toLocaleString()}</p>
        <p><a href="/">Go Back Home</a></p>
      </body>
      </html>
    `);
  } else if (request.url === "/about") {
    response.statusCode = 200;
    response.end(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>About Page</title>
        <style>
          body { font-family: Arial, sans-serif; text-align: center; margin-top: 50px; }
          h1 { color: darkgreen; }
          p { font-size: 1.1em; }
          ul { text-align: left; display: inline-block; margin-top: 20px; }
        </style>
      </head>
      <body>
        <h1>About Me</h1>
        <p>Hello! My name is Swapna. This is my Node.js HTTP server project.</p>
        <ul>
          <li>Learning Node.js basics</li>
          <li>Handling different routes</li>
          <li>Serving HTML content</li>
        </ul>
        <p><a href="/">Go Back Home</a></p>
      </body>
      </html>
    `);
  } else {
    response.statusCode = 404;
    response.end(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>404 Not Found</title>
        <style>
          body { font-family: Arial, sans-serif; text-align: center; margin-top: 50px; color: red; }
          a { display: inline-block; margin-top: 20px; text-decoration: none; color: darkblue; font-weight: bold; }
        </style>
      </head>
      <body>
        <h1>404 - Page Not Found</h1>
        <p>Oops! The URL you requested does not exist.</p>
        <a href="/">Go Back Home</a>
      </body>
      </html>
    `);
  }
}

const server = http.createServer(handleRequest);

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
