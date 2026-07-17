import mongoose from "mongoose";

import Customer from "../models/Customer.js";
import Policy from "../models/Policy.js";

import ApiError from "../utils/ApiError.js";

import {
  validatePolicy,
} from "../utils/validation.js";

const generatePolicyNumber = () => {
  const timestamp = Date.now().toString();

  const randomNumber = Math.floor(
    1000 + Math.random() * 9000
  );

  return `POL-${timestamp}-${randomNumber}`;
};

export const issuePolicy = async (
  req,
  res,
  next
) => {
  try {
    const {
      customerId,
      premium,
      premiumFrequency,
      policyTerm,
      startDate,
      nominee,
    } = req.body;

    if (!customerId) {
      throw new ApiError(
        400,
        "Validation failed",
        {
          customerId: "Customer is required",
        }
      );
    }

    if (
      !mongoose.Types.ObjectId.isValid(customerId)
    ) {
      throw new ApiError(
        404,
        "Customer not found"
      );
    }

    const customer = await Customer.findOne({
      _id: customerId,
      agent: req.user._id,
    });

    if (!customer) {
      throw new ApiError(
        404,
        "Customer not found"
      );
    }

    const policyData = {
      premium,
      premiumFrequency,
      policyTerm,
      startDate,
      nominee,
    };

    const errors = validatePolicy(
      policyData,
      customer
    );

    if (Object.keys(errors).length > 0) {
      throw new ApiError(
        400,
        "Validation failed",
        errors
      );
    }

    const policy = await Policy.create({
      policyNumber: generatePolicyNumber(),

      customer: customer._id,

      agent: req.user._id,

      premium: Number(premium),

      premiumFrequency,

      policyTerm: Number(policyTerm),

      startDate,

      nominee: {
        name: nominee.name.trim(),

        relationship:
          nominee.relationship.trim(),
      },
    });

    res.status(201).json({
      success: true,

      message: "Policy issued successfully",

      policy,
    });
  } catch (error) {
    next(error);
  }
};

export const getCustomerPolicies = async (
  req,
  res,
  next
) => {
  try {
    const { customerId } = req.params;

    if (
      !mongoose.Types.ObjectId.isValid(customerId)
    ) {
      throw new ApiError(
        404,
        "Customer not found"
      );
    }

    const customer = await Customer.findOne({
      _id: customerId,
      agent: req.user._id,
    });

    if (!customer) {
      throw new ApiError(
        404,
        "Customer not found"
      );
    }

    const policies = await Policy.find({
      customer: customer._id,
      agent: req.user._id,
    }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,

      customer: {
        id: customer._id,
        fullName: customer.fullName,
      },

      policies,
    });
  } catch (error) {
    next(error);
  }
};