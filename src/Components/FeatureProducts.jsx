import React, { useEffect, useState } from "react";
import productData from "../assets/ProductData.json";
import axios from "axios";
import { Link } from "react-router-dom";
// import { data } from "react-router-dom";

function FeatureProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await axios.get(
        "https://dummyjson.com/products?limit=6&skip=78",
      );
      setProducts(data.products);
      console.log(data);
    };
    fetchProducts();
  }, []);

  //   console.log(productData);
  return (
    <div className="">
      <div className="max-w-5xl m-auto mt-20">
        <h2 className="text-black text-2xl font-display font-bold mb-6">
          Featured Products
        </h2>
        <p className="text-secondary-text text-sm font-display">
          Discover our handpicked selection of must-have items, carefully
          curated to bring you the best in quality and style.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-6 gap-4 md:gap-6 ">
          {products.map((product) => (
            <Link
              to={`/product-details/${product.id}`}
              className="border-lg border-secondary-text shadow-sm hover:shadow-lg transition-shadow duration-200 ease-in-out"
              key={product.id}
            >
              <img
                src={product.thumbnail}
                className="w-full h-58 object-cover rounded-md"
              />
              <div className="p-4">
                <h3 className="text-primary-text font-bold text-lg font-display">
                  {product.name}
                </h3>
                <p className="text-primary-accent font-display text-xl mt-2">
                  {product.category}
                </p>
                <div className="flex justify-between items-center mt-4 ">
                  <span className="text-secondary-text text-sm">
                    ${product.price.toFixed(0)}
                  </span>
                  <div className="text-secondary-text text-sm">
                    {product.stock > 0
                      ? `${product.stock} In stock`
                      : "Out Stock"}
                  </div>
                </div>

                <div className="mt-4">
                  <span className="text-yellow-300">
                    {"★".repeat(Math.round(product.rating))}
                  </span>
                  <span className="text-gray-400">
                    {"★".repeat(Math.round(5 - product.rating))}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* inside in the loop  */}

      <div className="max-w-5xl m-auto mt-16 bg-black p-20 rounded-lg space-y-6  gap-4">
        <h1 className="text-secondary-background text-5xl font-heading font-black">
          Upgrade Your Everyday.
        </h1>
        <p className="text-amber-50 text-sm font-display mt-2">
          Find products that bring more convenience, style and inspiration to
          your life.
        </p>
        <button className="bg-primary-accent text-primary-background hover:bg-primary-text py-2 px-4 rounded-md">
          Explore More
        </button>
      </div>
    </div>
  );
}

export default FeatureProducts;
