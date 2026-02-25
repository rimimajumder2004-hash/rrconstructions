import { useState, useEffect } from "react";

function Items() {
  const [itemName, setItemName] = useState("");
  const [description, setDescription] = useState("");
  const [hsnCode, setHsnCode] = useState("");
  const [unit, setUnit] = useState("");
  const [defaultPrice, setDefaultPrice] = useState("");
  const [gstPercent, setGstPercent] = useState("");
  const [items, setItems] = useState([]);

  const token = localStorage.getItem("token");

  // 🔥 Fetch All Items
  const fetchItems = async () => {
    try {
      const response = await fetch("http://localhost:5000/items", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();
      setItems(data);

    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
  const loadItems = async () => {
    try {
      const response = await fetch("http://localhost:5000/items", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      console.log("Items API response:", data);

      if (Array.isArray(data)) {
        setItems(data);
      } else {
        console.log("Backend returned error:", data);
        setItems([]);
      }

    } catch (error) {
      console.error(error);
    }
  };

  if (token) {
    loadItems();
  }
}, [token]);

  // 🔥 Create Item
  const handleCreateItem = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/items", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          itemName,
          description,
          hsnCode,
          unit,
          defaultPrice: Number(defaultPrice),
          gstPercent: Number(gstPercent)
        })
      });

      const data = await response.json();
      alert(data.message);

      fetchItems();

      // Clear form
      setItemName("");
      setDescription("");
      setHsnCode("");
      setUnit("");
      setDefaultPrice("");
      setGstPercent("");

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Item Master</h2>

      <form onSubmit={handleCreateItem} style={{ marginBottom: "30px" }}>
        <input
          placeholder="Item Name"
          value={itemName}
          onChange={(e) => setItemName(e.target.value)}
          required
        />
        <br />

        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <br />

        <input
          placeholder="HSN Code"
          value={hsnCode}
          onChange={(e) => setHsnCode(e.target.value)}
        />
        <br />

        <input
          placeholder="Unit (Bag, Kg, etc)"
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
        />
        <br />

        <input
          type="number"
          placeholder="Default Price"
          value={defaultPrice}
          onChange={(e) => setDefaultPrice(e.target.value)}
          required
        />
        <br />

        <input
          type="number"
          placeholder="GST %"
          value={gstPercent}
          onChange={(e) => setGstPercent(e.target.value)}
          required
        />
        <br />

        <button type="submit">Create Item</button>
      </form>

      <h3>All Items</h3>

     <ul>
  {Array.isArray(items) &&
    items.map((item) => (
      <li key={item.id}>
        {item.itemName} - ₹{item.defaultPrice} - {item.gstPercent}%
      </li>
    ))}
</ul>
    </div>
  );
}

export default Items;