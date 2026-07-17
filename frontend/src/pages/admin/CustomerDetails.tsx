import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getCustomerDetails } from "../../api/adminCustomerApi";

export default function CustomerDetails() {
  const { id } = useParams();

  const [customer, setCustomer] = useState<any>(null);
  const [policies, setPolicies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCustomer();
  }, []);

  async function loadCustomer() {
    try {
      const res = await getCustomerDetails(id!);

      setCustomer(res.data.customer);
      setPolicies(res.data.policies);
    } catch (err) {
      console.error(err);
      alert("Failed to load customer");
    } finally {
      setLoading(false);
    }
  }

  if (loading)
    return <div className="p-8">Loading...</div>;

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-6">
        Customer Details
      </h1>

      <div className="bg-white rounded-xl shadow p-6 mb-6">

        <h2 className="text-xl font-semibold mb-4">
          Personal Information
        </h2>

        <div className="grid grid-cols-2 gap-4">

          <p><strong>Name:</strong> {customer.fullName}</p>

          <p><strong>Mobile:</strong> {customer.mobile}</p>

          <p><strong>Email:</strong> {customer.email || "-"}</p>

          <p><strong>Aadhaar:</strong> {customer.aadhaar}</p>

          <p><strong>PAN:</strong> {customer.pan || "-"}</p>

          <p><strong>Address:</strong> {customer.address}</p>

        </div>

      </div>

      <div className="bg-white rounded-xl shadow p-6 mb-6">

        <h2 className="text-xl font-semibold mb-4">
          Assigned Agent
        </h2>

        <p>
          <strong>Name:</strong> {customer.agent?.name}
        </p>

        <p>
          <strong>Email:</strong> {customer.agent?.email}
        </p>

      </div>

      <div className="bg-white rounded-xl shadow p-6">

        <h2 className="text-xl font-semibold mb-4">
          Policies ({policies.length})
        </h2>

        <table className="min-w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-3 text-left">
                Policy Number
              </th>

              <th className="p-3 text-left">
                Premium
              </th>

              <th className="p-3 text-left">
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            {policies.map((policy) => (
              <tr key={policy._id} className="border-b">

                <td className="p-3">
                  {policy.policyNumber}
                </td>

                <td className="p-3">
                  ₹{policy.premium.toLocaleString("en-IN")}
                </td>

                <td className="p-3">
                  {policy.status}
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}