const express = require("express");
const app = express();

app.use(express.json());

app.get("/users", (req, res) => {
  res.json({ message : "User service is working fine!" });
});

app.listen(3002, () => {
  console.log("User service is running on port 3002");
});
