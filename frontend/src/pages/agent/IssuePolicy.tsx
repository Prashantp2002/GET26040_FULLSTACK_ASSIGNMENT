import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";

import { getCustomer } from "../../api/customerApi";
import { issuePolicy } from "../../api/policyApi";

import type { Customer } from "../../types/customer";
import type { IssuePolicyForm } from "../../types/policy";

export default function IssuePolicy() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
  } = useForm<IssuePolicyForm>({
    defaultValues: {
      customerId: "",
      premium: 5000,
      premiumFrequency: "Monthly",
      policyTerm: 10,
      startDate: "",
      nominee: {
        name: "",
        relationship: "",
      },
    },
  });

  useEffect(() => {
    if (id) {
      loadCustomer();
    }
  }, [id]);

  async function loadCustomer() {
    try {
      const res = await getCustomer(id!);

      setCustomer(res.data.customer);
      setValue("customerId", id!);
    } catch (err) {
      console.error(err);
      alert("Failed to load customer");
    } finally {
      setLoading(false);
    }
  }

  async function onSubmit(data: IssuePolicyForm) {
    if (!customer) return;

    // Calculate Age
    const today = new Date();
    const dob = new Date(customer.dateOfBirth);

    let age = today.getFullYear() - dob.getFullYear();

    const monthDiff =
      today.getMonth() - dob.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 &&
        today.getDate() < dob.getDate())
    ) {
      age--;
    }

    // Rule 1
    if (age < 18 || age > 65) {
      alert(
        "Customer age must be between 18 and 65 years."
      );
      return;
    }

    // Rule 2
    if (
      data.premium > 50000 &&
      (!customer.pan || customer.pan.trim() === "")
    ) {
      alert(
        "PAN is mandatory if premium is greater than ₹50,000."
      );
      return;
    }

    // Rule 3
    if (
      data.nominee.name.trim().toLowerCase() ===
      customer.fullName.trim().toLowerCase()
    ) {
      alert(
        "Nominee cannot be the same person as the policyholder."
      );
      return;
    }

    // Rule 9
    const selectedDate = new Date(data.startDate);
    selectedDate.setHours(0, 0, 0, 0);

    const currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);

    if (selectedDate < currentDate) {
      alert(
        "Policy start date cannot be in the past."
      );
      return;
    }

    try {
      await issuePolicy(data);

      alert("Policy issued successfully");

      navigate("/agent/customers");
    } catch (err: any) {
      console.error(err);

      if (err.response?.data?.errors) {
        const errors = Object.values(
          err.response.data.errors
        ).join("\n");

        alert(`Validation Errors:\n\n${errors}`);
      } else if (err.response?.data?.message) {
        alert(err.response.data.message);
      } else {
        alert("Failed to issue policy");
      }
    }
  }

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  if (!customer) {
    return (
      <div className="p-6">
        Customer not found
      </div>
    );
  }

  // Calculate Age for display
  const today = new Date();
  const dob = new Date(customer.dateOfBirth);

  let age =
    today.getFullYear() - dob.getFullYear();

  const monthDiff =
    today.getMonth() - dob.getMonth();

  if (
    monthDiff < 0 ||
    (monthDiff === 0 &&
      today.getDate() < dob.getDate())
  ) {
    age--;
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow p-6">

        <h1 className="text-3xl font-bold mb-6">
          Issue Policy
        </h1>

        <div className="bg-gray-100 rounded-lg p-4 mb-8">
          <h2 className="text-lg font-semibold mb-3">
            Customer Information
          </h2>

          <div className="grid grid-cols-2 gap-4">

            <p>
              <strong>Name:</strong>{" "}
              {customer.fullName}
            </p>

            <p>
              <strong>Age:</strong> {age} Years
            </p>

            <p>
              <strong>Mobile:</strong>{" "}
              {customer.mobile}
            </p>

            <p>
              <strong>PAN:</strong>{" "}
              {customer.pan || "Not Available"}
            </p>

            <p>
              <strong>Aadhaar:</strong>{" "}
              {customer.aadhaar}
            </p>

          </div>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6"
        >

          <input
            type="hidden"
            {...register("customerId")}
          />
                    {/* Premium */}

          <div>
            <label className="block font-medium mb-2">
              Premium (₹)
            </label>

            <input
              type="number"
              autoComplete="off"
              className="w-full border rounded px-3 py-2"
              {...register("premium", {
                required: "Premium is required",
                valueAsNumber: true,
                min: {
                  value: 5000,
                  message: "Minimum premium is ₹5000",
                },
                max: {
                  value: 10000000,
                  message: "Premium is too high",
                },
              })}
            />

            <p className="text-red-500 text-sm mt-1">
              {errors.premium?.message}
            </p>
          </div>

          {/* Premium Frequency */}

          <div>
            <label className="block font-medium mb-2">
              Premium Frequency
            </label>

            <select
              className="w-full border rounded px-3 py-2"
              {...register("premiumFrequency", {
                required: "Premium frequency is required",
              })}
            >
              <option value="Monthly">Monthly</option>
              <option value="Quarterly">Quarterly</option>
              <option value="Half-Yearly">Half-Yearly</option>
              <option value="Yearly">Yearly</option>
            </select>

            <p className="text-red-500 text-sm mt-1">
              {errors.premiumFrequency?.message}
            </p>
          </div>

          {/* Policy Term */}

          <div>
            <label className="block font-medium mb-2">
              Policy Term
            </label>

            <select
              className="w-full border rounded px-3 py-2"
              {...register("policyTerm", {
                valueAsNumber: true,
                required: "Policy term is required",
              })}
            >
              <option value={10}>10 Years</option>
              <option value={15}>15 Years</option>
              <option value={20}>20 Years</option>
              <option value={25}>25 Years</option>
              <option value={30}>30 Years</option>
            </select>

            <p className="text-red-500 text-sm mt-1">
              {errors.policyTerm?.message}
            </p>
          </div>

          {/* Start Date */}

          <div>
            <label className="block font-medium mb-2">
              Policy Start Date
            </label>

            <input
              type="date"
              min={new Date().toISOString().split("T")[0]}
              className="w-full border rounded px-3 py-2"
              {...register("startDate", {
                required: "Start date is required",
              })}
            />

            <p className="text-red-500 text-sm mt-1">
              {errors.startDate?.message}
            </p>
          </div>

          {/* Nominee Name */}

          <div>
            <label className="block font-medium mb-2">
              Nominee Name
            </label>

            <input
              type="text"
              autoComplete="off"
              className="w-full border rounded px-3 py-2"
              placeholder="Enter nominee name"
              {...register("nominee.name", {
                required: "Nominee name is required",
                minLength: {
                  value: 3,
                  message:
                    "Nominee name must be at least 3 characters",
                },
                pattern: {
                  value: /^[A-Za-z ]+$/,
                  message: "Only alphabets are allowed",
                },
              })}
            />

            <p className="text-red-500 text-sm mt-1">
              {errors.nominee?.name?.message}
            </p>
          </div>

          {/* Relationship */}

          <div>
            <label className="block font-medium mb-2">
              Relationship
            </label>

            <input
              type="text"
              autoComplete="off"
              className="w-full border rounded px-3 py-2"
              placeholder="Father / Mother / Wife / Son"
              {...register("nominee.relationship", {
                required: "Relationship is required",
                minLength: {
                  value: 2,
                  message:
                    "Relationship must be at least 2 characters",
                },
                pattern: {
                  value: /^[A-Za-z ]+$/,
                  message: "Only alphabets are allowed",
                },
              })}
            />

            <p className="text-red-500 text-sm mt-1">
              {errors.nominee?.relationship?.message}
            </p>
          </div>

          {/* Submit */}

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              disabled={isSubmitting || loading}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded disabled:opacity-50"
            >
              {isSubmitting
                ? "Issuing..."
                : "Issue Policy"}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}