import express from "express";

import {
  issuePolicy,
  getCustomerPolicies,
} from "../controllers/policy.controller.js";

import {
  protect,
} from "../middleware/auth.middleware.js";

import {
  authorize,
} from "../middleware/role.middleware.js";

const router = express.Router();

router.use(protect);

router.use(authorize("agent"));

router.post("/issue", issuePolicy);

router.get(
  "/customer/:customerId",
  getCustomerPolicies
);

export default router;