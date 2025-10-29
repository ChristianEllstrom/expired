import { useState } from "react";

export default function App() {
  const [items, setItems] = useState([
    { id: 1, name: "Spinach", quantity: 1, expiresOn: "2025-10-29" },
    { id: 2, name: "Milk", quantity: 2, expiresOn: "2025-11-01" },
    { id: 3, name: "Yogurt", quantity: 5, expiresOn: "2025-11-04" },
  ]);

  const [form, setForm] = useState({
    name: "",
    quantity: 1,
    expiresOn: "",
  });

  function handleAdd(e) {
    e.preventDefault();
    const newItem = {
      id: Date.now(),
      ...form,
    };
    setItems((prev) => [...prev, newItem]);
    setForm({ name: "", quantity: 1, expiresOn: "" });
  }

  function handleDelete(id, name) {
    const ok = window.confirm(
      `Delete "${name}" from inventory? This cannot be undone.`
    );
    if (!ok) return;
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  function isExpiringSoon(dateStr) {
    const today = new Date();
    const expires = new Date(dateStr);
    const diffDays = (expires - today) / (1000 * 60 * 60 * 24);
    return diffDays <= 7;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center">
      <div className="w-full max-w-2xl space-y-6">

        {/* HEADER / HERO CARD */}
        <div className="bg-white shadow rounded-xl border border-gray-200 p-6 text-center">
          {/* top image banner */}
          <img
            src="/expired-header.png"
            alt="Expired header"
            className="mx-auto mb-4 w-full max-w-sm rounded-lg"
          />

          {/* tagline */}
          <p className="text-sm text-gray-600">
            Track items, quantities, and expiration dates.
          </p>
        </div>

        {/* INPUT / TABLE CARD */}
        <div className="bg-white shadow rounded-xl border border-gray-200 overflow-hidden">
          {/* Add item form */}
          <div className="p-4 border-b border-gray-200">
            <form
              onSubmit={handleAdd}
              className="flex flex-col gap-2 md:flex-row md:items-end md:flex-wrap"
            >
              <div className="flex flex-col flex-1 min-w-[140px]">
                <label className="text-xs font-medium text-gray-700 mb-1">
                  Item name
                </label>
                <input
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Milk"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  required
                />
              </div>

              <div className="flex flex-col w-20">
                <label className="text-xs font-medium text-gray-700 mb-1">
                  Qty
                </label>
                <input
                  type="number"
                  min="1"
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={form.quantity}
                  onChange={(e) =>
                    setForm({ ...form, quantity: e.target.value })
                  }
                  required
                />
              </div>

              <div className="flex flex-col min-w-[140px]">
                <label className="text-xs font-medium text-gray-700 mb-1">
                  Expires
                </label>
                <input
                  type="date"
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={form.expiresOn}
                  onChange={(e) =>
                    setForm({ ...form, expiresOn: e.target.value })
                  }
                  required
                />
              </div>

              <button
                type="submit"
                className="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700 active:bg-blue-800 transition md:self-end"
              >
                Add
              </button>
            </form>
          </div>

          {/* Table */}
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
              <tr>
                <th className="py-3 px-4 font-medium">Item</th>
                <th className="py-3 px-4 font-medium">Qty</th>
                <th className="py-3 px-4 font-medium">Expires</th>
                <th className="py-3 px-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="text-gray-800">
              {items
                .sort(
                  (a, b) =>
                    new Date(a.expiresOn) - new Date(b.expiresOn)
                )
                .map((item) => (
                  <tr
                    key={item.id}
                    className={`border-b border-gray-100 last:border-b-0 ${
                      isExpiringSoon(item.expiresOn)
                        ? "bg-red-50"
                        : "bg-white"
                    }`}
                  >
                    <td className="py-3 px-4 font-medium text-gray-900">
                      {item.name}
                    </td>
                    <td className="py-3 px-4">{item.quantity}</td>
                    <td className="py-3 px-4">
                      {new Date(item.expiresOn).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => handleDelete(item.id, item.name)}
                        className="inline-flex items-center gap-1 text-xs font-medium border border-red-300 text-red-600 rounded-md px-2 py-1 hover:bg-red-600 hover:text-white hover:border-red-600 active:scale-95 transition"
                        title="Delete item"
                      >
                        <span
                          className="block w-3 h-3 leading-none"
                          aria-hidden="true"
                        >
                          🗑️
                        </span>
                        <span className="hidden sm:inline">Delete</span>
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>

          <p className="text-[11px] text-gray-400 text-center py-3">
            Rows tinted red expire in the next 7 days.
          </p>
        </div>

      </div>
    </div>
  );
}
