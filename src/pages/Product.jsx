import React, { useState, useEffect } from "react";

const menuList = ["Kopi Tubruk", "Kopi Susu", "Espresso", "Latte", "Americano"];

export default function Product() {
  const [coffeeImage, setCoffeeImage] = useState(null);

  // Ambil gambar kopi random dari API
  useEffect(() => {
  fetch("/random.json")
    .then((res) => res.json())
    .then((data) => {
      console.log("Data API:", data);
      setCoffeeImage(data.file);
    })
    .catch((err) => console.error("Error fetch coffee image:", err));
}, []);

  // State untuk pesanan tiap menu
  const [orders, setOrders] = useState(
    menuList.reduce((acc, menu) => {
      acc[menu] = [];
      return acc;
    }, {})
  );

  // State untuk form input tiap menu (CRUD)
  const [forms, setForms] = useState(
    menuList.reduce((acc, menu) => {
      acc[menu] = { id: null, name: "", quantity: "", notes: "", isEditing: false };
      return acc;
    }, {})
  );

  // State untuk search menu
  const [search, setSearch] = useState("");

  // Filter menu berdasarkan search (case insensitive)
  const filteredMenus = menuList.filter((menu) =>
    menu.toLowerCase().includes(search.toLowerCase())
  );

  // Handle perubahan form input
  const handleChange = (menu, e) => {
    const { name, value } = e.target;
    setForms((prev) => ({
      ...prev,
      [menu]: { ...prev[menu], [name]: value },
    }));
  };

  // Tambah pesanan baru
  const handleAdd = (menu) => {
    const form = forms[menu];
    if (!form.name || !form.quantity) return alert("Isi nama dan jumlah pesanan!");
    const newOrder = {
      id: Date.now(),
      name: form.name,
      quantity: parseInt(form.quantity),
      notes: form.notes,
    };
    setOrders((prev) => ({
      ...prev,
      [menu]: [...prev[menu], newOrder],
    }));
    setForms((prev) => ({
      ...prev,
      [menu]: { id: null, name: "", quantity: "", notes: "", isEditing: false },
    }));
  };

  // Edit pesanan
  const handleEdit = (menu, order) => {
    setForms((prev) => ({
      ...prev,
      [menu]: { ...order, isEditing: true },
    }));
  };

  // Update pesanan
  const handleUpdate = (menu) => {
    const form = forms[menu];
    if (!form.name || !form.quantity) return alert("Isi nama dan jumlah pesanan!");
    setOrders((prev) => ({
      ...prev,
      [menu]: prev[menu].map((order) =>
        order.id === form.id
          ? { id: form.id, name: form.name, quantity: parseInt(form.quantity), notes: form.notes }
          : order
      ),
    }));
    setForms((prev) => ({
      ...prev,
      [menu]: { id: null, name: "", quantity: "", notes: "", isEditing: false },
    }));
  };

  // Hapus pesanan
  const handleDelete = (menu, id) => {
    if (window.confirm("Yakin hapus pesanan ini?")) {
      setOrders((prev) => ({
        ...prev,
        [menu]: prev[menu].filter((order) => order.id !== id),
      }));
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      {coffeeImage && (
        <div className="mb-6 flex justify-center">
          <img
            src={coffeeImage}
            alt="Gambar Kopi Random"
            className="rounded-lg shadow-md max-h-72 object-cover"
          />
        </div>
      )}

      <h1 className="text-3xl font-bold mb-6 text-stone-800">
        Halaman Pemesanan Kopi Nusantara
      </h1>

      {/* Search menu */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="Cari menu kopi..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-stone-300 rounded px-4 py-2 w-full sm:w-1/2"
        />
      </div>

      {filteredMenus.length === 0 ? (
        <p className="text-stone-500">Menu tidak ditemukan.</p>
      ) : (
        filteredMenus.map((menu) => (
          <div
            key={menu}
            className="mb-10 p-6 border rounded bg-yellow-50 shadow-sm"
          >
            <h2 className="text-2xl font-semibold mb-4 text-yellow-900">{menu}</h2>

            {/* Form input */}
            <div className="mb-4 flex flex-wrap gap-3 items-center">
              <input
                type="text"
                name="name"
                placeholder="Nama pemesan"
                value={forms[menu].name}
                onChange={(e) => handleChange(menu, e)}
                className="border border-yellow-400 rounded px-3 py-2 flex-1 min-w-[180px]"
              />
              <input
                type="number"
                name="quantity"
                placeholder="Jumlah"
                value={forms[menu].quantity}
                onChange={(e) => handleChange(menu, e)}
                className="border border-yellow-400 rounded px-3 py-2 w-28"
                min={1}
              />
              <input
                type="text"
                name="notes"
                placeholder="Catatan (opsional)"
                value={forms[menu].notes}
                onChange={(e) => handleChange(menu, e)}
                className="border border-yellow-400 rounded px-3 py-2 flex-1 min-w-[180px]"
              />
              {forms[menu].isEditing ? (
                <button
                  onClick={() => handleUpdate(menu)}
                  className="bg-yellow-700 text-white px-4 py-2 rounded hover:bg-yellow-800"
                >
                  Update
                </button>
              ) : (
                <button
                  onClick={() => handleAdd(menu)}
                  className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700"
                >
                  Tambah
                </button>
              )}
            </div>

            {/* List pesanan */}
            {orders[menu].length === 0 ? (
              <p className="text-yellow-700">Belum ada pesanan untuk menu ini.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {orders[menu].map((order) => (
                  <div
                    key={order.id}
                    className="border border-yellow-300 rounded p-4 bg-yellow-100 flex flex-col justify-between"
                  >
                    <div>
                      <p>
                        <span className="font-semibold">Nama:</span> {order.name}
                      </p>
                      <p>
                        <span className="font-semibold">Jumlah:</span> {order.quantity}
                      </p>
                      {order.notes && (
                        <p>
                          <span className="font-semibold">Catatan:</span> {order.notes}
                        </p>
                      )}
                    </div>
                    <div className="mt-4 flex gap-2">
                      <button
                        onClick={() => handleEdit(menu, order)}
                        className="bg-yellow-400 px-3 py-1 rounded hover:bg-yellow-500"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(menu, order.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}
