import Policy from "../models/Policy.js";
import Customer from "../models/Customer.js";

export const getDashboardStats = async (req, res) => {
  try {
    const agentId = req.user._id;

    const totalCustomers = await Customer.countDocuments({
      agent: agentId,
    });

    const totalPolicies = await Policy.countDocuments({
      agent: agentId,
    });

    const activePolicies = await Policy.countDocuments({
      agent: agentId,
      status: "Active",
    });

    const inactivePolicies = await Policy.countDocuments({
      agent: agentId,
      status: "Inactive",
    });

    const premiumResult = await Policy.aggregate([
      {
        $match: {
          agent: agentId,
        },
      },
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

    res.status(200).json({
      success: true,
      data: {
        totalCustomers,
        totalPolicies,
        activePolicies,
        inactivePolicies,
        totalPremium,
      },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard statistics",
    });
  }
};