const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

// where the orders are stored
const DB_FILE = path.join(__dirname, "data", "orders.json");

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

//  functions

function getOrders() {
  const data = fs.readFileSync(DB_FILE, "utf-8");
  return JSON.parse(data);
}

function saveOrders(orders) {
  fs.writeFileSync(DB_FILE, JSON.stringify(orders, null, 2));
}



// get all orders
app.get("/api/orders", (req, res) => {
  const orders = getOrders();
  res.json(orders);
});

// add a new order
app.post("/api/orders", (req, res) => {
  const { name, phone, address, items, total } = req.body;

  // Input warning
  if (!name || !phone || !address || !items || items.length === 0) {
    return res.status(400).json({ error: "Please fill in all fields and select at least one pizza." });
  }

  const orders = getOrders();

  const newOrder = {
    id: orders.length + 1001, 
    name: name,
    phone: phone,
    address: address,
    items: items,
    total: total,
    status: "Received",
    date: new Date().toLocaleString()
  };

  orders.push(newOrder);
  saveOrders(orders);

  res.status(201).json({ message: "Order placed!", order: newOrder });
});

// update order status
app.put("/api/orders/:id", (req, res) => {
  const orders = getOrders();
  const id = Number(req.params.id);
  const order = orders.find(o => o.id === id);

  if (!order) {
    return res.status(404).json({ error: "Order not found." });
  }

  order.status = req.body.status;
  saveOrders(orders);

  res.json({ message: "Status updated.", order: order });
});

// delete an order
app.delete("/api/orders/:id", (req, res) => {
  let orders = getOrders();
  const id = Number(req.params.id);
  const exists = orders.find(o => o.id === id);

  if (!exists) {
    return res.status(404).json({ error: "Order not found." });
  }

  orders = orders.filter(o => o.id !== id);
  saveOrders(orders);

  res.json({ message: "Order deleted." });
});

// start the server
app.listen(PORT, () => {
  console.log("Server running at http://localhost:" + PORT);
  console.log("Admin page: http://localhost:" + PORT + "/admin.html");
});
