import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get(`https://dummyjson.com/products${id}`);
        setProducts(data.products);
        console.log(data);
      } catch (e) {
        console.log(e);
      }
    };
    fetchProducts();
  }, []);
  return (
    <div>
      <h1>{products.name}</h1>
    </div>
  );
}

export default ProductDetails;
