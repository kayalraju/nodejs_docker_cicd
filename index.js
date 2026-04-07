const express = require("express");
const app = express();


app.get("/", (req, res) => {
    return res.json({ message: "Hello World" });
});

const port = 8080;
app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});