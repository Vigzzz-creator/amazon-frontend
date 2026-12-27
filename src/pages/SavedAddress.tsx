
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import {
  addAddress, deleteAddress,
  selectAddress, setDefaultAddress,
  updateAddress, type Address
} from "../features/addressSlice";

function SavedAddresses() {
  const dispatch = useAppDispatch();

  const { items, selectedAddressId } = useAppSelector(
    (state) => state.address
  );

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pinCode: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!/^\d{10}$/.test(formData.phone)) {
      alert("Enter a valid 10-digit phone number");
      return;
    }

    if (!/^\d{6}$/.test(formData.pinCode)) {
      alert("Enter a valid 6-digit PIN code");
      return;
    }

    if (editingId) {
      const existingAddress = items.find(
        (item) => item.id === editingId
      );

      if (!existingAddress) return;

      dispatch(
        updateAddress({
          ...formData,
          id: editingId,
          isDefault: existingAddress.isDefault,
        })
      );
    } else {
      dispatch(
        addAddress({
          ...formData,
          id: crypto.randomUUID(),
          isDefault: items.length === 0,
        })
      );
    }

    setFormData({
      fullName: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      pinCode: "",
    });

    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (item: Address) => {
    setFormData({
      fullName: item.fullName,
      phone: item.phone,
      address: item.address,
      city: item.city,
      state: item.state,
      pinCode: item.pinCode,
    });

    setEditingId(item.id);
    setShowForm(true);
  };
   return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">
        Your Addresses
      </h1>

      <button
        onClick={() => setShowForm(!showForm)}
        className="border border-gray-400 rounded p-5 w-50% text-left mb-4 hover:bg-gray-500"
      >
        + Add a new address
      </button>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="border rounded-lg p-5 mb-6 space-y-4"
        >
          <h2 className="text-lg font-semibold">
            {editingId ? "Edit Address" : "Add a new address"}
          </h2>

          {[
            ["fullName", "Full Name"],
            ["phone", "Mobile Number"],
            ["address", "House No., Street, Area"],
            ["city", "City"],
            ["state", "State"],
            ["pinCode", "PIN Code"],
          ].map(([name, label]) => (
            <div key={name}>
              <label className="block font-medium mb-1">
                {label}
              </label>

              <input
                name={name}
                value={formData[name as keyof typeof formData]}
                onChange={handleChange}
                required
                className="border rounded w-full p-2"
              />
            </div>
          ))}

          <button
            type="submit"
            className="bg-yellow-400 hover:bg-yellow-500 px-5 py-2 rounded"
          >
            {editingId ? "Update Address" : "Save Address"}
          </button>
        </form>
      )}

      <div className="grid md:grid-cols-2 gap-5">
        {items.map((item) => (
          <div
            key={item.id}
            className={`border rounded-lg p-5 ${selectedAddressId === item.id
                ? "border-orange-500"
                : "border-gray-300"
              }`}
          >
            {item.isDefault && (
              <span className="text-green-700 text-sm font-semibold">
                DEFAULT ADDRESS
              </span>
            )}

            <h3 className="font-bold mt-2">
              {item.fullName}
            </h3>

            <p>{item.phone}</p>
            <p>{item.address}</p>
            <p>
              {item.city}, {item.state} - {item.pinCode}
            </p>

            <div className="flex flex-wrap gap-3 mt-4 text-sm">
              <button
                onClick={() => dispatch(selectAddress(item.id))}
                className="text-blue-600"
              >
                {selectedAddressId === item.id
                  ? "Selected"
                  : "Deliver to this address"}
              </button>

              {!item.isDefault && (
                <button
                  onClick={() =>
                    dispatch(setDefaultAddress(item.id))
                  }
                  className="text-blue-600"
                >
                  Set as default
                </button>
              )}

              <button
                onClick={() => handleEdit(item)}
                className="text-blue-600"
              >
                Edit
              </button>

              <button
                onClick={() => dispatch(deleteAddress(item.id))}
                className="text-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {items.length === 0 && !showForm && (
        <p className="text-gray-500">
          You haven't saved any addresses yet.
        </p>
      )}
    </div>
  );
}

export default SavedAddresses;


 