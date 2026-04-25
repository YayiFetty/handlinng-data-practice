const express = require("express");
const app = express();
app.use(express.json());
const port = 3003;
let users = [
  {
    id: 1,
    name: "yayi",
  },
  {
    id: 2,
    name: "fetty",
  },
  {
    id: 3,
    name: "mimi",
  },
  {
    id: 4,
    name: "minah",
  },
];
app.get("/", (req, res) => {
  res.send("welcome to my API");
});

//get all users
app.get("/users", (req, res) => {
  res.json(users);
});

//get the single user
app.get("/users/:id", (req, res) => {
  const user = users.find((u) => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({ mesage: "user not found" });
  }
  res.json(user);
});

//create new user

app.post("/users", (req, res) => {
  if (!req.body || !req.body.name) {
    return res.status(400).json({ message: "Name is required" });
  }
  const newUser = {
    id: users.length + 1,
    name: req.body.name,
  };

  users.push(newUser);
  res.status(201).json(newUser);
});
app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
