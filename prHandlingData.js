const express = require("express");
const app = express();
app.use(express.json());
const port = 3003;
let users = [
  {
    id: 1,
    name: "yayi",
    email: "yayi@gmail.com",
  },
  {
    id: 2,
    name: "fetty",
    email: "fetty@gmail.com",
  },
  {
    id: 3,
    name: "mimi",
    email: "mimi@gmail.com",
  },
  {
    id: 4,
    name: "minah",
    email: "minah@gmail.com",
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
    return res.status(404).json({ message: "user not found" });
  }
  res.json(user);
});

//create new user

app.post("/users", (req, res) => {
  let { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ message: "Name and Email is required" });
  }
  const newUser = {
    id: users.length ? users[users.length - 1].id : 1,
    name,
    email,
  };

  users.push(newUser);
  res.status(201).json(newUser);
});

//update
app.put("/users/:id", (req, res) => {
  const user = users.find((u) => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({
      message: "user not found",
    });
  }
  const { name, email } = req.body;
  if (name) user.name = name;
  if (email) user.email = email;
  res.json(user);
});
app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
