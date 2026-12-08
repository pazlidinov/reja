console.log('ok');
const express = require("express")
const app = express()
const fs = require("fs");


let user;
fs.readFile("database/user.json", "utf8", (err, data) => {
    if (err) {
        console.log("ERROR:", err);
    } else {
        user = JSON.parse(data);
    }
});

// MongoDB chaqirish
const db = require("./server").db()

//1 Kirish code
app.use(express.static("public"));
app.use(express.json())
app.use(express.urlencoded({ extended: true }));

//2: Session code

//3 Views code
app.set("views", "views");
app.set("view engine", "ejs");

//4 Routing code
// app.get("/", function (req, res) {
//     res.end("<h1>HELLO WORLD by Magnus</h1>")
// });
// app.get("/gift", function (req, res) {
//     res.end("<h1>Siz sovg'alar bo'limidasiz</h1>")
// });
app.get("/", function (req, res) {
    res.render("reja")
})

app.get('/author', (req, res) => {
    res.render("author", { user: user })
})


module.exports = app