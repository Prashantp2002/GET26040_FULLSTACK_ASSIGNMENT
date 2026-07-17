import mongoose from "mongoose";

const policySchema = new mongoose.Schema(
  {
    policyNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
      index: true,
    },

    agent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      immutable: true,
      index: true,
    },

    premium: {
      type: Number,
      required: [true, "Premium is required"],
      min: [5000, "Minimum premium is ₹5,000"],
    },

    premiumFrequency: {
      type: String,
      required: [true, "Premium frequency is required"],
      enum: ["Monthly", "Quarterly", "Half-Yearly", "Yearly"],
    },

    policyTerm: {
      type: Number,
      required: [true, "Policy term is required"],
      enum: [10, 15, 20, 25, 30],
    },

    startDate: {
      type: Date,
      required: [true, "Policy start date is required"],
    },

    nominee: {
      name: {
        type: String,
        required: [true, "Nominee name is required"],
        trim: true,
      },

      relationship: {
        type: String,
        required: [true, "Nominee relationship is required"],
        trim: true,
      },
    },

    status: {
  type: String,
  enum: [
    "Active",
    "Expired",
    "Inactive",
  ],
  default: "Active",
}
  },
  {
    timestamps: true,
  }
);

const Policy = mongoose.model("Policy", policySchema);

export default Policy;