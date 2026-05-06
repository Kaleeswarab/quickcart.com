import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3001/products")
      .then((res) => setProducts(res.data))
      .catch((e) => console.log(e.description));
  }, []);

  return (
    <div>
        <h1>QuickCart Products List:</h1>
      {products.map((p) => (
        <div key="{p.id}">
          <h2>{p.name}</h2>
          <p>{p.description}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
