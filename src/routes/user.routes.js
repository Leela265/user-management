const express = require("express");
const router = express.Router();

const userController = require("../controllers/user.controller");
const { validateUser } = require("../validations/user.validation");

// CREATE user
router.post("/", validateUser, userController.createUser);

// READ users
router.get("/", userController.getAllUsers);
router.get("/:id", userController.getUserById);

// UPDATE user
router.put("/:id", validateUser, userController.updateUser);

// DELETE user
router.delete("/:id", userController.deleteUser);

module.exports = router;
