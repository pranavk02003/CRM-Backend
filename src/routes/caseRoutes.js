import express from "express";
import validateToken from "../middleware/validateTokenMiddleware.js";
import {
  createCase,
  getAllCases,
  updateCase,
  deleteCase
} from "../controllers/caseController.js";

const router = express.Router();

router.post("/", validateToken, createCase);
router.get("/", validateToken, getAllCases);
router.put("/:id", validateToken, updateCase);
router.delete("/:id", validateToken, deleteCase);

export default router;