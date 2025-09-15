const userRouter = require("express").Router();
const userController = require("../controllers/userController");
const authMiddleware = require("../auth");

userRouter.post("/:id", authMiddleware,userController);

 


module.exports = userRouter;