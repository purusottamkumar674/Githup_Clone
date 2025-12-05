const express = require("express");

const userController = require("../controllers/userController");

const userRouter = express.Router();

userRouter.get("/allUser", userController.getAllUsers);
userRouter.post("/signup", userController.signup);
userRouter.post("/login", userController.login);
userRouter.get("/UserProfile", userController.getUserProfile);
userRouter.put("/updateUser", userController.updateUserProfile);
userRouter.delete("/deleteUser", userController.deleteUserProfile);

module.exports = userRouter;