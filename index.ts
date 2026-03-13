import http from "node:http";
import fs from "node:fs/promises";

const port = 8080;

const server = http.createServer((req, res) => {
  switch (req.url) {
    case "/": 
      {
        res.writeHead(200, { 'Content-Type': 'text/html' });

        fs.readFile("./index.html")
        .then(data => {
          res.end(data);
        })

        break;
      }
    case "/about":
      {
        res.writeHead(200, { 'Content-Type': 'text/html' });

        fs.readFile("./about.html")
        .then(data => {
          res.end(data);
        })

        break;
      }
    case "/contact-me":
      {
        res.writeHead(200, { 'Content-Type': 'text/html' });

        fs.readFile("./contact-me.html")
        .then(data => {
          res.end(data);
        })

        break;
      }
    default:
      {
        res.writeHead(404, "Page not found.", { 'Content-Type': 'text/html' });

        fs.readFile("./404.html")
        .then(data => {
          res.end(data);
        })
        
        return;
      }
  }
})

server.listen(port, () => {
  console.log(`Server is started at port no ${port}`);
});
