import express from "express";
import User from "../models/users.js";
import { getAllUsers, createUser, updateUser, deleteUser } from "../controllers/users.controllers.js";

const router = express.Router();

router.get("/", getAllUsers);

router.post("/", createUser);

router.put("/:userId", updateUser);

router.delete("/:userId", deleteUser);

export default router;
