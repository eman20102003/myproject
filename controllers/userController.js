const users = require("../users");
const userController = (req, res) => {
  const id = parseInt(req.params.id);

  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  const username = req.headers["username"];
  const password = req.headers["password"];

  if (user.username !== username || user.password !== password) {
    return res.status(401).json({ error: "Unauthorized: Wrong username or password for this ID" });
  }
   user.username = "admin" ;
   
  res.json({ name: user.username})};
  
module.exports  = userController;