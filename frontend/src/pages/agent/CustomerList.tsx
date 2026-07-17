import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getCustomers } from "../../api/customerApi";
import CreateCustomerModal from "../../components/CreateCustomerModal";

import type { Customer } from "../../types/customer";

export default function CustomerList() {
  const navigate = useNavigate();

  const PAGE_SIZE = 10;

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);

  const [showModal, setShowModal] = useState(false);

  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalCustomers: 0,
    limit: PAGE_SIZE,
  });

  useEffect(() => {
    loadCustomers();
  }, [page, search]);

  async function loadCustomers() {
    try {
      setLoading(true);

      const res = await getCustomers(
        page,
        PAGE_SIZE,
        search
      );

      setCustomers(res.data.customers);
      setPagination(res.data.pagination);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-60">
        <h2 className="text-xl font-semibold">
          Loading...
        </h2>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          Customers
        </h1>

        <button
          onClick={() => setShowModal(true)}
          className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
        >
          + Create Customer
        </button>
      </div>

      {/* Search */}

      <div className="mb-6">
        <input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Search by name or mobile..."
          className="border rounded p-3 w-80"
        />
      </div>

      {/* Table */}

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">
                Name
              </th>

              <th className="p-3 text-left">
                Mobile
              </th>

              <th className="p-3 text-left">
                Email
              </th>

              <th className="p-3 text-left">
                PAN
              </th>

              <th className="p-3 text-left">
                Status
              </th>

              <th className="p-3 text-center">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {customers.length > 0 ? (
              customers.map((customer) => (
                <tr
                  key={customer._id}
                  className="border-t hover:bg-gray-50"
                >
                  <td className="p-3">
                    {customer.fullName}
                  </td>

                  <td className="p-3">
                    {customer.mobile}
                  </td>

                  <td className="p-3">
                    {customer.email || "-"}
                  </td>

                  <td className="p-3">
                    {customer.pan || "-"}
                  </td>

                  <td className="p-3">
                    {customer.isActive ? (
                      <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm">
                        Active
                      </span>
                    ) : (
                      <span className="px-3 py-1 rounded-full bg-red-100 text-red-700 text-sm">
                        Inactive
                      </span>
                    )}
                  </td>

                  <td className="p-3">
                    <div className="flex gap-2 justify-center">
                      <button
                        onClick={() =>
                          navigate(
                            `/agent/customers/${customer._id}`
                          )
                        }
                        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                      >
                        View
                      </button>

                      <button
                        onClick={() =>
                          navigate(
                            `/agent/customers/edit/${customer._id}`
                          )
                        }
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                      >
                        Edit
                      </button>

                      <button
  onClick={() =>
    navigate(
      `/agent/customers/${customer._id}/issue-policy`
    )
  }
  className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded"
>
  Issue Policy
</button>
<button
  onClick={() =>
    navigate(
      `/agent/customers/${customer._id}/policies`
    )
  }
  className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 rounded"
>
  Policies
</button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="text-center py-8 text-gray-500"
                >
                  No customers found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}

      <div className="flex justify-between items-center mt-6">
        <div className="text-sm text-gray-600">
          Page{" "}
          <strong>{pagination.currentPage}</strong>{" "}
          of{" "}
          <strong>{pagination.totalPages}</strong>

          {" • "}

          Total Customers:{" "}
          <strong>
            {pagination.totalCustomers}
          </strong>
        </div>

        <div className="flex gap-2">
          <button
            disabled={page === 1}
            onClick={() =>
              setPage((prev) => prev - 1)
            }
            className="border px-4 py-2 rounded disabled:opacity-50"
          >
            Previous
          </button>

          <button
            disabled={
              page === pagination.totalPages
            }
            onClick={() =>
              setPage((prev) => prev + 1)
            }
            className="border px-4 py-2 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>

      {/* Create Customer Modal */}

      {showModal && (
        <CreateCustomerModal
          onClose={() => setShowModal(false)}
          onSuccess={loadCustomers}
        />
      )}
    </div>
  );
}