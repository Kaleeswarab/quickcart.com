const express = require("express");
const app = express();

app.use(express.json());

app.get("/orders", (req, res) => {
    res.json({message: "Order service is working fine!"});
});

app.listen(3003, () => {
    console.log("Order service is running on port 3003");
}); 