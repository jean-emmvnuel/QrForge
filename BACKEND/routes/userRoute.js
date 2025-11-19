const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const auth = require("../middlewares/authMiddleware");

// router.get("/users", userController.getAllUsers);
// router.get("/users/:id", userController.getUserById);
router.post("/signup", userController.createUser);
router.post("/login", userController.Login);
router.get("/me", auth, userController.getUser);
// router.put("/users/:id", userController.updateUser);
// router.delete("/users/:id", userController.deleteUser);

module.exports = router;