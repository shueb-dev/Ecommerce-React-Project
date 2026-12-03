import axios from "axios";
import React, { useEffect, useState } from "react";
import ProductItem from "./ProductItem";
// import ProductItem from "./ProductItem";

function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await axios.get(
        "https://dummyjson.com/products?limit=100",
      );
      setProducts(data.products);
      console.log(data);
    };
    fetchProducts();
  }, []);

  return (
    <div className="mt-20">
      <h2 className="text-black text-2xl font-display font-bold mb-6">
        Explore Our Collection
      </h2>
      <p className="text-secondary-text text-sm font-display">
        Find products that match your style, interests and everyday needs.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-6 gap-6 ">
        {products.length > 0 &&
          products.map((product) => (
            <ProductItem key={product.id} product={product} />
          ))}
      </div>
    </div>
  );
}

export default ProductList;
