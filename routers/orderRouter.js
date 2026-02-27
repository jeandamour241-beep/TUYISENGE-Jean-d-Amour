import express from "express";
import { createOder } from "../controllers/orderController.js";

const router = express.Router();

router.post("/order", createOder);

export default router;
