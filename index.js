const express = require("express");
const path = require("path")
const app = express();
const port = 3000;

app.use(express.static(path.join(__dirname, "/public")))

app.get("/", (req, resp)=>{
    resp.sendFile(path.join(__dirname, "view", "index.html"))
    // resp.send("Our first API endpoint");
});

app.get("/props", (req, resp) => {
    resp.redirect("/properties")
})

app.get("/properties", (req, resp) => {
    resp.sendFile(path.join(__dirname, "view", "properties.html"))
})

app.get("/contact", (req, resp) => {
    resp.sendFile(path.join(__dirname, "view", "contact.html"))

})

app.use ((req, resp) =>{
    resp.status(404).sendFile(path.join(__dirname, "view", "404.html"))
})

app.listen(port, () => {
    console.log("server is running");
});