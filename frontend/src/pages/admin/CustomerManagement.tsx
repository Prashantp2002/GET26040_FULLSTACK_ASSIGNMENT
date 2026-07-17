import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCustomers } from "../../api/adminCustomerApi";

interface Customer {
  _id: string;
  fullName: string;
  mobile: string;
  email: string;
  aadhaar: string;
  pan?: string;
  createdAt: string;
  agent: {
    _id: string;
    name: string;
  };
}

export default function CustomerManagement() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadCustomers();
  }, []);

  async function loadCustomers() {
    try {
      const res = await getCustomers();
      setCustomers(res.data.customers);
    } catch (err) {
      console.error(err);
      alert("Failed to load customers");
    } finally {
      setLoading(false);
    }
  }

  const filteredCustomers = customers.filter((customer) => {
    const q = search.toLowerCase();

    return (
      customer.fullName.toLowerCase().includes(q) ||
      customer.mobile.includes(search) ||
      customer.email?.toLowerCase().includes(q) ||
      customer.aadhaar.includes(search) ||
      customer.agent?.name.toLowerCase().includes(q)
    );
  });

  if (loading) {
    return (
      <div className="p-8 text-center text-lg">
        Loading customers...
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          Customer Management
        </h1>

        <div className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold">
          Total Customers: {customers.length}
        </div>
      </div>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by name, mobile, email, Aadhaar or agent..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg px-4 py-2 w-full"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white rounded-xl shadow">
        <table className="min-w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">Customer</th>
              <th className="p-4 text-left">Mobile</th>
              <th className="p-4 text-left">Email</th>
              <th className="p-4 text-left">Aadhaar</th>
              <th className="p-4 text-left">PAN</th>
              <th className="p-4 text-left">Agent</th>
              <th className="p-4 text-left">Created</th>
              <th className="p-4 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredCustomers.length > 0 ? (
              filteredCustomers.map((customer) => (
                <tr
                  key={customer._id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="p-4 font-medium">
                    {customer.fullName}
                  </td>

                  <td className="p-4">
                    {customer.mobile}
                  </td>

                  <td className="p-4">
                    {customer.email || "-"}
                  </td>

                  <td className="p-4">
                    {customer.aadhaar}
                  </td>

                  <td className="p-4">
                    {customer.pan || "-"}
                  </td>

                  <td className="p-4">
                    {customer.agent?.name}
                  </td>

                  <td className="p-4">
                    {new Date(customer.createdAt).toLocaleDateString(
                      "en-IN"
                    )}
                  </td>

                  <td className="p-4 text-center">
                    <Link
                      to={`/admin/customers/${customer._id}`}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={8}
                  className="text-center p-8 text-gray-500"
                >
                  No customers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}