// create a file

const fs = require('fs')
fs.writeFile('fs.txt', "This practice file.", (err, data) => {
    if (err) {
        console.log(err)
    } else {
        console.log(data)
    }
})

fs.readFile("fs.txt", "utf-8", (err, data) => {
    if (err) {
        console.log(err)
    } else {
        console.log(data)
    }
})

fs.appendFile("fs.txt", "  New line added", (err) => {
    if (err) {
        console.log(err)
    } else {
        console.log("new line added")
    }
})

// fs.mkdir("newFile", (err) => {
//     if (err) {
//         console.log(err)
//     } else {
//         console.log("done")
//     }
// })



fs.rmdir("newFile", (err) => {
    if (err) {
        console.log(err)
    } else {
        console.log("done")
    }
})