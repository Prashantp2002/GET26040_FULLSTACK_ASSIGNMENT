import mongoose from "mongoose";

import Customer from "../models/Customer.js";

import ApiError from "../utils/ApiError.js";

import {
  validateCustomer,
} from "../utils/validation.js";

import {
  maskCustomerPII,
} from "../utils/maskPII.js";


export const createCustomer = async (
  req,
  res,
  next
) => {
  try {
    const errors = validateCustomer(req.body);

    if (Object.keys(errors).length > 0) {
      throw new ApiError(
        400,
        "Validation failed",
        errors
      );
    }

    const {
      fullName,
      dateOfBirth,
      mobile,
      email,
      aadhaar,
      pan,
      address,
    } = req.body;

    const normalizedAadhaar =
      String(aadhaar).trim();

    const normalizedPAN = pan
      ? String(pan).trim().toUpperCase()
      : undefined;

    const duplicateConditions = [
      {
        aadhaar: normalizedAadhaar,
      },
    ];

    if (normalizedPAN) {
      duplicateConditions.push({
        pan: normalizedPAN,
      });
    }

    const existingCustomer =
      await Customer.findOne({
        $or: duplicateConditions,
      });

    if (existingCustomer) {
      const duplicateErrors = {};

      if (
        existingCustomer.aadhaar ===
        normalizedAadhaar
      ) {
        duplicateErrors.aadhaar =
          "Aadhaar number already exists";
      }

      if (
        normalizedPAN &&
        existingCustomer.pan === normalizedPAN
      ) {
        duplicateErrors.pan =
          "PAN already exists";
      }

      throw new ApiError(
        409,
        "Customer already exists",
        duplicateErrors
      );
    }

    const customer = await Customer.create({
      fullName: fullName.trim(),

      dateOfBirth,

      mobile: String(mobile).trim(),

      email: email
        ? email.trim().toLowerCase()
        : undefined,

      aadhaar: normalizedAadhaar,

      pan: normalizedPAN,

      address: address.trim(),

      agent: req.user._id,
    });

    res.status(201).json({
      success: true,

      message: "Customer created successfully",

      customer: maskCustomerPII(customer),
    });
  } catch (error) {
    next(error);
  }
};


export const searchCustomers = async (
  req,
  res,
  next
) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const search = (req.query.search || "").trim();

    const filter = {
      agent: req.user._id,
    };

    if (search) {
      const escapedQuery = search.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      filter.$or = [
        {
          fullName: {
            $regex: escapedQuery,
            $options: "i",
          },
        },
        {
          mobile: {
            $regex: escapedQuery,
            $options: "i",
          },
        },
        {
          pan: {
            $regex: escapedQuery,
            $options: "i",
          },
        },
        {
          aadhaar: {
            $regex: escapedQuery,
            $options: "i",
          },
        },
      ];
    }

    const totalCustomers =
      await Customer.countDocuments(filter);

    const customers = await Customer.find(filter)
      .sort({
        createdAt: -1,
      })
      .skip((page - 1) * limit)
      .limit(limit);

    res.status(200).json({
      success: true,
      customers: customers.map(maskCustomerPII),
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(totalCustomers / limit),
        totalCustomers,
        limit,
      },
    });
  } catch (error) {
    next(error);
  }
};


export const getCustomerById = async (
  req,
  res,
  next
) => {
  try {
    if (
      !mongoose.Types.ObjectId.isValid(
        req.params.id
      )
    ) {
      throw new ApiError(
        404,
        "Customer not found"
      );
    }

    const customer = await Customer.findOne({
      _id: req.params.id,

      agent: req.user._id,
    });

    if (!customer) {
      throw new ApiError(
        404,
        "Customer not found"
      );
    }

    res.status(200).json({
  success: true,
  customer: maskCustomerPII(customer),
});
  } catch (error) {
    next(error);
  }
};
export const getCustomerForEdit = async (
  req,
  res,
  next
) => {
  try {
    if (
      !mongoose.Types.ObjectId.isValid(req.params.id)
    ) {
      throw new ApiError(
        404,
        "Customer not found"
      );
    }

    const customer = await Customer.findOne({
      _id: req.params.id,
      agent: req.user._id,
    });

    if (!customer) {
      throw new ApiError(
        404,
        "Customer not found"
      );
    }

    // Return full customer details for editing
    res.status(200).json({
      success: true,
      customer,
    });
  } catch (error) {
    next(error);
  }
};

export const updateCustomer = async (
  req,
  res,
  next
) => {
  try {
    if (
      !mongoose.Types.ObjectId.isValid(
        req.params.id
      )
    ) {
      throw new ApiError(
        404,
        "Customer not found"
      );
    }

    const customer = await Customer.findOne({
      _id: req.params.id,

      agent: req.user._id,
    });

    if (!customer) {
      throw new ApiError(
        404,
        "Customer not found"
      );
    }

    const updatedData = {
      fullName:
        req.body.fullName ?? customer.fullName,

      dateOfBirth:
        req.body.dateOfBirth ??
        customer.dateOfBirth,

      mobile:
        req.body.mobile ?? customer.mobile,

      email:
        req.body.email ?? customer.email,

      aadhaar:
        req.body.aadhaar ?? customer.aadhaar,

      pan:
        req.body.pan ?? customer.pan,

      address:
        req.body.address ?? customer.address,
    };

    const errors = validateCustomer(updatedData);

    if (Object.keys(errors).length > 0) {
      throw new ApiError(
        400,
        "Validation failed",
        errors
      );
    }

    const normalizedAadhaar = String(
      updatedData.aadhaar
    ).trim();

    const normalizedPAN = updatedData.pan
      ? String(updatedData.pan)
          .trim()
          .toUpperCase()
      : undefined;

    const duplicateConditions = [
      {
        aadhaar: normalizedAadhaar,
      },
    ];

    if (normalizedPAN) {
      duplicateConditions.push({
        pan: normalizedPAN,
      });
    }

    const duplicateCustomer =
      await Customer.findOne({
        _id: {
          $ne: customer._id,
        },

        $or: duplicateConditions,
      });

    if (duplicateCustomer) {
      const duplicateErrors = {};

      if (
        duplicateCustomer.aadhaar ===
        normalizedAadhaar
      ) {
        duplicateErrors.aadhaar =
          "Aadhaar number already exists";
      }

      if (
        normalizedPAN &&
        duplicateCustomer.pan === normalizedPAN
      ) {
        duplicateErrors.pan =
          "PAN already exists";
      }

      throw new ApiError(
        409,
        "Duplicate customer data",
        duplicateErrors
      );
    }

    customer.fullName =
      updatedData.fullName.trim();

    customer.dateOfBirth =
      updatedData.dateOfBirth;

    customer.mobile = String(
      updatedData.mobile
    ).trim();

    customer.email = updatedData.email
      ? updatedData.email.trim().toLowerCase()
      : undefined;

    customer.aadhaar = normalizedAadhaar;

    customer.pan = normalizedPAN;

    customer.address =
      updatedData.address.trim();

    await customer.save();

    res.status(200).json({
      success: true,

      message: "Customer updated successfully",

      customer: maskCustomerPII(customer),
    });
  } catch (error) {
    next(error);
  }
};