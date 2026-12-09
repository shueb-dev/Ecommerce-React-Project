import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function NewArrivals() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await axios.get(
        "https://dummyjson.com/products?limit=4&skip=97",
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
          New Arrivals
        </h2>
        <p className="text-secondary-text text-sm font-display">
          Check out our latest arrivals!
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 mt-6 gap-6 ">
          {products.map((product) => (
            <Link
              to={`/product-details/${product.id}`}
              className="border-lg border-secondary-text shadow-sm hover:shadow-lg transition-shadow duration-200 ease-in-out"
              key={product.id}
            >
              <img
                src={product.thumbnail}
                className="w-full h-58 object-cover rounded-sm"
              />
              <div className="p-4">
                <h3 className="text-primary-text font-bold text-lg font-display">
                  {product.name}
                </h3>
                <p className="text-primary-accent font-display mt-2">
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

      {/* why you choose us section  */}

      <div className="max-w-5xl m-auto mt-16">
        <h1 className="text-primary-text font-heading text-2xl mb-6 font-bold">
          Why Shop With Nova
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-secondary-background p-6 rounded-lg shadow-sm space-y-2">
            <h3 className="text-primary-text font-bold font-display">
              Quality Products
            </h3>
            <p className="text-secondary-text text-sm/relaxed text-md">
              Curated and quality-checked.
            </p>
          </div>
          <div className="bg-secondary-background p-6 rounded-lg shadow-sm space-y-2">
            <h3 className="text-primary-text font-bold font-display">
              Easy Shopping
            </h3>
            <p className="text-secondary-text text-sm/relaxed text-md">
              Fast search, simple checkout.
            </p>
          </div>
          <div className="bg-secondary-background p-6 rounded-lg shadow-sm space-y-2">
            <h3 className="text-primary-text font-bold font-display">
              Reliable Support
            </h3>
            <p className="text-secondary-text text-sm/relaxed text-md">
              Real people, every day.
            </p>
          </div>
          <div className="bg-secondary-background p-6 rounded-lg shadow-sm space-y-2">
            <h3 className="text-primary-text font-bold font-display">
              Convenient Returns
            </h3>
            <p className="text-secondary-text text-sm/relaxed text-md text-md">
              30-day hassle-free returns.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewArrivals;
