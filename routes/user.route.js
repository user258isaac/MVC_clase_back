import { Router } from "express";
import { getUsers, createUser } from "../controller/user.controller.js";
import { insertMiddleware } from "../middlewares/user.middleware.js";

const router = Router();

router.get("/users", getUsers);
router.post("/users", insertMiddleware, createUser);

export default router;
