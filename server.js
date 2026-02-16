const express = require("express");
const cors = require("cors");
const db = require("./db.json");

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    status: "OK",
    message: "SpicX API is running",
    endpoints: {
      data: "/data",
      products: "/products",
      categories: "/categories",
      users: "/users",
    },
  });
});

app.get("/data", (req, res) => {
  res.json(db);
});

app.get("/products", (req, res) => {
  res.json(db.products || []);
});

app.get("/products/:id", (req, res) => {
  const product = db.products.find((p) => p.id === parseInt(req.params.id));
  product ? res.json(product) : res.status(404).json({ message: "Not found" });
});

app.get("/categories", (req, res) => {
  res.json(db.categories || []);
});

app.get("/users", (req, res) => {
  res.json(db.users || []);
});

app.listen(port, () => {
  console.log(`✅ API running on port ${port}`);
});
