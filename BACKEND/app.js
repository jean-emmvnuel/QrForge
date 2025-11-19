const express = require("express");
const app = express();
const userRoute = require("./routes/userRoute");
// const userAuth = require("./middleware/userAuth");
//middleware
app.use(express.static("public"));
app.use(express.json());

app.get("/", (req, res) => {
    res.redirect("/api");
});

app.get("/api", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});

app.use("/api/users", userRoute);



app.listen(3000, () => console.log("Server started on http://localhost:3000"));