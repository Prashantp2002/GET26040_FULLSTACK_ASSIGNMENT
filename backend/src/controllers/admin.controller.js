import User from "../models/User.js";
import Customer from "../models/Customer.js";
import Policy from "../models/Policy.js";
import ApiError from "../utils/ApiError.js";

export const createAgent = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const errors = {};

    if (!name?.trim()) {
      errors.name = "Agent name is required";
    }

    if (!email?.trim()) {
      errors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      errors.email = "Invalid email format";
    }

    if (!password) {
      errors.password = "Password is required";
    } else if (password.length < 6) {
      errors.password =
        "Password must be at least 6 characters";
    }

    if (Object.keys(errors).length > 0) {
      throw new ApiError(
        400,
        "Validation failed",
        errors
      );
    }

    const normalizedEmail = email
      .trim()
      .toLowerCase();

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      throw new ApiError(
        409,
        "Agent already exists",
        {
          email: "Email already exists",
        }
      );
    }

    const agent = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
      role: "agent",
    });

    res.status(201).json({
      success: true,
      message: "Agent created successfully",
      agent: {
        id: agent._id,
        name: agent.name,
        email: agent.email,
        role: agent.role,
        isActive: agent.isActive,
        createdAt: agent.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getAgents = async (req, res, next) => {
  try {
    const page = Math.max(
      Number.parseInt(req.query.page, 10) || 1,
      1
    );

    const limit = Math.min(
      Math.max(
        Number.parseInt(req.query.limit, 10) || 10,
        1
      ),
      100
    );

    const skip = (page - 1) * limit;

    const filter = {
      role: "agent",
    };

    if (req.query.status) {
      const status = req.query.status.toLowerCase();

      if (!["active", "inactive"].includes(status)) {
        throw new ApiError(
          400,
          "Invalid status filter",
          {
            status:
              "Status must be Active or Inactive",
          }
        );
      }

      filter.isActive = status === "active";
    }

    const [agents, totalAgents] = await Promise.all([
      User.find(filter)
        .select("-password")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),

      User.countDocuments(filter),
    ]);

    const totalPages = Math.ceil(
      totalAgents / limit
    );

    res.status(200).json({
      success: true,
      agents,
      pagination: {
        currentPage: page,
        totalPages,
        totalAgents,
        limit,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getAgentById = async (
  req,
  res,
  next
) => {
  try {
    const agent = await User.findOne({
      _id: req.params.id,
      role: "agent",
    }).select("-password");

    if (!agent) {
      throw new ApiError(
        404,
        "Agent not found"
      );
    }

    const [
      customerCount,
      policyCount,
      activePolicyCount,
      policies,
    ] = await Promise.all([
      Customer.countDocuments({
        agent: agent._id,
      }),

      Policy.countDocuments({
        agent: agent._id,
      }),

      Policy.countDocuments({
        agent: agent._id,
        status: "Active",
      }),

      Policy.find({
        agent: agent._id,
      }).select("premium"),
    ]);

    const totalPremium = policies.reduce(
      (sum, policy) => sum + (policy.premium || 0),
      0
    );

    res.status(200).json({
      success: true,
      agent,
      summary: {
        customers: customerCount,
        policies: policyCount,
        activePolicies: activePolicyCount,
        totalPremium,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const deactivateAgent = async (
  req,
  res,
  next
) => {
  try {
    const agent = await User.findOne({
      _id: req.params.id,
      role: "agent",
    });

    if (!agent) {
      throw new ApiError(
        404,
        "Agent not found"
      );
    }

    if (!agent.isActive) {
      throw new ApiError(
        400,
        "Agent is already inactive"
      );
    }

    agent.isActive = false;

    await agent.save();

    res.status(200).json({
      success: true,
      message: "Agent deactivated successfully",
      agent: {
        id: agent._id,
        name: agent.name,
        email: agent.email,
        isActive: agent.isActive,
      },
    });
  } catch (error) {
    next(error);
  }
};
export const getDashboardStats = async (req, res, next) => {
  try {
    const [
      totalAgents,
      totalCustomers,
      totalPolicies,
      activePolicies,
      inactivePolicies,
    ] = await Promise.all([
      User.countDocuments({
        role: "agent",
      }),

      Customer.countDocuments(),

      Policy.countDocuments(),

      Policy.countDocuments({
        status: "Active",
      }),

      Policy.countDocuments({
        status: "Inactive",
      }),
    ]);

    const premiumResult = await Policy.aggregate([
      {
        $group: {
          _id: null,
          totalPremium: {
            $sum: "$premium",
          },
        },
      },
    ]);

    const totalPremium =
      premiumResult.length > 0
        ? premiumResult[0].totalPremium
        : 0;

    const recentAgents = await User.find({
      role: "agent",
    })
      .select("name email isActive createdAt")
      .sort({ createdAt: -1 })
      .limit(5);

    const recentPolicies = await Policy.find()
      .populate("customer", "fullName")
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      data: {
        totalAgents,
        totalCustomers,
        totalPolicies,
        activePolicies,
        inactivePolicies,
        totalPremium,
        recentAgents,
        recentPolicies,
      },
    });
  } catch (error) {
    next(error);
  }
};
export const getAllPolicies = async (req, res, next) => {
  try {
    const policies = await Policy.find()
      .populate("customer", "fullName email phone")
      .populate("agent", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      policies,
    });
  } catch (error) {
    next(error);
  }
};
export const updatePolicyStatus = async (
  req,
  res,
  next
) => {
  try {
    const { status } = req.body;

    const allowedStatus = [
      "Active",
  "Expired",
  "Inactive",
    ];

    if (!allowedStatus.includes(status)) {
      throw new ApiError(
        400,
        "Invalid policy status"
      );
    }

    const policy = await Policy.findById(
      req.params.id
    );

    if (!policy) {
      throw new ApiError(
        404,
        "Policy not found"
      );
    }

    policy.status = status;

    await policy.save();

    res.status(200).json({
      success: true,
      message: "Policy status updated successfully",
      policy,
    });
  } catch (error) {
    next(error);
  }
};
export const getAllCustomers = async (req, res, next) => {
  try {
    const customers = await Customer.find()
      .populate("agent", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: customers.length,
      customers,
    });
  } catch (error) {
    next(error);
  }
};
export const getCustomerDetails = async (req, res, next) => {
  try {
    const customer = await Customer.findById(req.params.id)
      .populate("agent", "name email");

    if (!customer) {
      throw new ApiError(404, "Customer not found");
    }

    const policies = await Policy.find({
      customer: customer._id,
    });

    res.status(200).json({
      success: true,
      customer,
      policies,
    });
  } catch (error) {
    next(error);
  }
};
export const updateAgentStatus = async (
  req,
  res,
  next
) => {
  try {
    const { isActive } = req.body;

    const agent = await User.findOne({
      _id: req.params.id,
      role: "agent",
    });

    if (!agent) {
      throw new ApiError(404, "Agent not found");
    }

    agent.isActive = isActive;

    await agent.save();

    res.status(200).json({
      success: true,
      message: `Agent ${
        isActive ? "activated" : "deactivated"
      } successfully`,
      agent,
    });
  } catch (error) {
    next(error);
  }
};