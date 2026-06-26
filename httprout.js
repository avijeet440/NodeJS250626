const http = require("http");
const server = http.createServer((req, res) => {
    let url = req.url
    console.log(url)
    if (url === "/") {
        res.writeHead(200, { "Content-Type": "text/html" })
        res.write("<h2> this is our home page</h2>")
        res.end()
    }
    else if (url === "/about") {
        res.writeHead(200, { "Content-Type": "text/html" })
        res.write("<h2> this is our about page</h2>")
        res.end()
    } else if (url === "/service") {
        res.writeHead(200, { "Content-Type": "text/html" })
        res.write("<h2> this is our service page</h2>")
        res.end()
    } else {
        res.writeHead(404, { "Content-Type": "text/html" })
        // res.write("<h2> this is our service page</h2>")
        res.end("404 not found")
    }
})

server.listen(5000, () => {
    console.log("server is running")
})