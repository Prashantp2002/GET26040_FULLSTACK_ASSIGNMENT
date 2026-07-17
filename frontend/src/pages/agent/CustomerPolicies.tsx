import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getCustomerPolicies } from "../../api/policyApi";

import type { Policy } from "../../types/policy";

export default function CustomerPolicies() {
  const { id } = useParams();

  const [loading, setLoading] = useState(true);

  const [customerName, setCustomerName] =
    useState("");

  const [policies, setPolicies] =
    useState<Policy[]>([]);

  useEffect(() => {
    loadPolicies();
  }, []);

  async function loadPolicies() {
    try {
      const res =
        await getCustomerPolicies(id!);

      setCustomerName(
        res.data.customer.fullName
      );

      setPolicies(res.data.policies);
    } catch (err) {
      console.error(err);

      alert("Failed to load policies");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="p-6">
        Loading...
      </div>
    );
  }

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-2">
        Customer Policies
      </h1>

      <p className="text-gray-600 mb-6">
        {customerName}
      </p>

      <div className="bg-white rounded-lg shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-3 text-left">
                Policy Number
              </th>

              <th className="p-3 text-left">
                Premium
              </th>

              <th className="p-3 text-left">
                Frequency
              </th>

              <th className="p-3 text-left">
                Term
              </th>

              <th className="p-3 text-left">
                Start Date
              </th>

              <th className="p-3 text-left">
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            {policies.length > 0 ? (

              policies.map((policy) => (

                <tr
                  key={policy._id}
                  className="border-t"
                >

                  <td className="p-3">
                    {policy.policyNumber}
                  </td>

                  <td className="p-3">
                    ₹{policy.premium}
                  </td>

                  <td className="p-3">
                    {policy.premiumFrequency}
                  </td>

                  <td className="p-3">
                    {policy.policyTerm} Years
                  </td>

                  <td className="p-3">
                    {new Date(
                      policy.startDate
                    ).toLocaleDateString()}
                  </td>

                  <td className="p-3">

                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        policy.status ===
                        "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {policy.status}
                    </span>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan={6}
                  className="text-center py-8"
                >
                  No policies issued.
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}