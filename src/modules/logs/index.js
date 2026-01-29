import { Router } from "express";
import * as controller from "./log.controller.js";

const router = Router();

router.post("/collection/logs/capped", controller.createLogsCollection);
router.post("/logs", controller.insertLog);

export default router;
