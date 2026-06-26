console.log(__dirname)
console.log(__filename)
console.error("error")
console.warn("warn")
console.table("table")
setTimeout(() => {
    console.log("2 second later")
}, 2000)

// setInterval(() => {
//     console.log(new Date())
// }, 1000);
console.log(process.argv);
console.log(process.platform)
global.myName = "Avi"
console.log(myName)

const B = require("./math")
let result = B(3, 4)
console.log(result)

