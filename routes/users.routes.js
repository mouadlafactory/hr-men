import express from "express";
import { getAllUsers, createUser, updateUser, deleteUser, getUserById } from "../controllers/users.controllers.js";

const router = express.Router();

// Get all users
router.get("/", getAllUsers);

// Get user by ID
router.get("/:userId", getUserById);

// Create new user
router.post("/", createUser);

// Update user by ID
router.put("/:userId", updateUser);

// Delete user by ID
router.delete("/:userId", deleteUser);

export default router;
