import express from "express";

import {
    verifyBatch
} from "../controllers/verificationController.js";

const router = express.Router();

router.get(
    "/:batchCode",
    verifyBatch
);

export default router;
