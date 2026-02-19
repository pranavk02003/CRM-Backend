import express from "express";
import validateToken from "../middleware/validateTokenMiddleware.js";
import {
  createCustomer,
  getAllCustomers,
  updateCustomer,
  deleteCustomer
} from "../controllers/customerController.js";

const router = express.Router();

router.post("/", validateToken, createCustomer);
router.get("/", validateToken, getAllCustomers);
router.put("/:id", validateToken, updateCustomer);
router.delete("/:id", validateToken, deleteCustomer);

export default router;