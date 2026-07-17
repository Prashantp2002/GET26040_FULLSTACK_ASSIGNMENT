import express from "express";

import {
  createAgent,
  getAgents,
  getAgentById,
  deactivateAgent,
  getDashboardStats,
   getAllPolicies,
  updatePolicyStatus,
  getAllCustomers,
  getCustomerDetails,
  updateAgentStatus
} from "../controllers/admin.controller.js";

import {
  protect,
} from "../middleware/auth.middleware.js";

import {
  authorize,
} from "../middleware/role.middleware.js";

const router = express.Router();

router.use(protect);

router.use(authorize("admin"));

router.post("/agents", createAgent);

router.get("/agents", getAgents);

router.get("/agents/:id", getAgentById);

router.delete("/agents/:id", deactivateAgent);
router.get("/dashboard", protect, getDashboardStats);
router.get(
  "/policies",
  protect,
  getAllPolicies
);

router.patch(
  "/policies/:id/status",
  protect,
  updatePolicyStatus
);
router.get(
  "/customers",
  protect,
  getAllCustomers
);
router.get(
  "/customers/:id",
  protect,
  getCustomerDetails
);
router.patch(
  "/agents/:id/status",
  protect,
  updateAgentStatus
);
export default router;