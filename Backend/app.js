const   express = require("express");
const   app = express();

app.use(express.json());

let users = [];

app.get("/users", (req,res) => {
    res.json(users);
});

app.post("/users", (req,res) => {
    const   name = req.body.name;
    users.push(name);
    res.json({ message:"added", users });
});

app.delete("/users", (req,res) => {
    users.pop();
    res.json({ message:"deleted", users });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
