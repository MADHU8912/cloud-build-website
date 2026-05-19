const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.send("<h1>Cloud Build Website Running Successfully</h1>");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});