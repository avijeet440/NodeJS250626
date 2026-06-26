//path Module
const path = require("path")
const filePath1 = "/D/NodeJS250626/path.js"
const filePath = "/user/NodeJS250626/path.js"
console.log(path.basename(filePath));
console.log(path.dirname(filePath1));
console.log(path.dirname(filePath));
console.log(path.extname(filePath));


//os module
const os = require('os')

console.log("Operation system is - ", os.platform());
console.log("Operation system is - ", os.totalmem());
console.log("Operation system is - ", os.freemem());

//url Module
const url = require("url")
const myURL = ("https://chatgpt.com/c/6a3e3fb3-633c-83ee-aa8d-ac9c7029f770");


const urlParse = url.parse(myURL, true);
console.log(urlParse.host)
console.log(urlParse.search)
console.log(urlParse.query)

const URL1 = new URL("https://chatgpt.com/c/6a3e3fb3-633c-83ee-aa8d-ac9c7029f770")
console.log(URL1.hostname)




// //fs module
// const fs = require("fs")
// fs.writeFileSync('hello.txt', 'Hello node js')

// let res = fs.readFileSync("hello.txt", "utf-8")
// console.log(res)

// fs.appendFileSync("hello.txt", "  I am learning node js")

// fs.unlinkSync('hello.txt')
// // fs.mkdirSync("newFolder")
// fs.rmdirSync("newFolder")

//async version

const fs = require("fs")
// fs.writeFile('hello2.txt', 'Hello node js by async', (err) => {
//     console.log(err);
// })
let res = fs.readFile("hello2.txt", "utf-8", (err, data) => {
    if (err) {
        console.log(err);
    } else {
        console.log(data)
    }
})


console.log(res)


fs.appendFile("hello2.txt", "This is new text", (err) => {
    if (err) {
        console.log(err)
    } else {
        console.log("New line added.")
    }
})

fs.unlink("hello1.txt", (err) => {
    if (err) {
        console(err)
    } else {
        console.log("file deleted")
    }
})