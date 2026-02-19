import express from "express";
import { getUsers, getUserById } from "../controllers/userController.js";
import validateToken from "../middleware/validateTokenMiddleware.js";

const router = express.Router();

router.get("/", validateToken, getUsers);
router.get("/:id", validateToken, getUserById);

export default router;