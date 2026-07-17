import express from "express";

import {
  createCustomer,
  searchCustomers,
  getCustomerById,
  getCustomerForEdit,
  updateCustomer,
} from "../controllers/customer.controller.js";

import {
  protect,
} from "../middleware/auth.middleware.js";

import {
  authorize,
} from "../middleware/role.middleware.js";

const router = express.Router();

router.use(protect);

router.use(authorize("agent"));

router.post("/", createCustomer);

router.get("/", searchCustomers);

router.get("/:id/edit", getCustomerForEdit);



router.get("/:id", getCustomerById);

router.put("/:id", updateCustomer);

export default router;