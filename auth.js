const users = require("./users");


function authMiddleware(req, res, next) {
  const username = req.headers["username"];
  const password = req.headers["password"];


  const user = users.find(u => u.username === username && u.password === password);

  if (user) {
    next(); 
  } else {
    res.status(401).json({ error: "Unauthorized: Wrong username or password" });
  }
}

module.exports = authMiddleware;
