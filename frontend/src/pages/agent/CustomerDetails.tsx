import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getCustomer } from "../../api/customerApi";
import type { Customer } from "../../types/customer";

export default function CustomerDetails() {
  const { id } = useParams();

  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCustomer();
  }, []);

  async function loadCustomer() {
    try {
      const res = await getCustomer(id!);
      setCustomer(res.data.customer);
    } catch (err) {
      console.error(err);
      alert("Failed to load customer");
    } finally {
      setLoading(false);
    }
  }

  if (loading)
    return (
      <div className="p-6">
        Loading...
      </div>
    );

  if (!customer)
    return (
      <div className="p-6">
        Customer not found
      </div>
    );

  return (
    <div className="p-6">
      <div className="bg-white rounded-lg shadow p-6 max-w-3xl">

        <h1 className="text-3xl font-bold mb-6">
          Customer Details
        </h1>

        <div className="grid grid-cols-2 gap-6">

          <div>
            <label className="font-semibold">
              Full Name
            </label>

            <p>{customer.fullName}</p>
          </div>

          <div>
            <label className="font-semibold">
              Mobile
            </label>

            <p>{customer.mobile}</p>
          </div>

          <div>
            <label className="font-semibold">
              Email
            </label>

            <p>{customer.email || "-"}</p>
          </div>

          <div>
            <label className="font-semibold">
              PAN
            </label>

            <p>{customer.pan || "-"}</p>
          </div>

          <div>
            <label className="font-semibold">
              Aadhaar
            </label>

            <p>{customer.aadhaar}</p>
          </div>

          <div>
            <label className="font-semibold">
              DOB
            </label>

            <p>
              {new Date(customer.dateOfBirth).toLocaleDateString()}
            </p>
          </div>

          <div className="col-span-2">
            <label className="font-semibold">
              Address
            </label>

            <p>{customer.address}</p>
          </div>

        </div>
      </div>
    </div>
  );
}