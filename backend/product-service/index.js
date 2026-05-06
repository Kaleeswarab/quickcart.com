const express = require("express");
const cors = require("cors");
const app = express();

app.use(express.json());

app.get("/products", (req, res) => {   
    res.json([
        {
            id: 1,
            name: "Laptop",
            description: "High-performance laptop for work and play.",
            "price": 999.99
        },
        {
            id: 2,
            name: "Smartphone",
            description: "Latest smartphone with advanced features.",
            "price": 599.99
        }
    ]);
});

app.listen(3001, () => {
    console.log("Product service is running on port 3001");
});

