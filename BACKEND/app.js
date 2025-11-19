const express = require("express");
const app = express();

//middleware
app.use(express.static("public"));

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});

app.get("/users", userAuth)



app.listen(3000, () => console.log("Server started on http://localhost:3000"));