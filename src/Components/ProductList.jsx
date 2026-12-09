import axios from "axios";
import React, { useEffect, useState } from "react";
import ProductItem from "./ProductItem";
import ProductsSkeleton from "./ProductsSkeleton";
// import ProductItem from "./ProductItem";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [Loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(
          "https://dummyjson.com/products?limit=100",
        );
        setProducts(data.products);
        setLoading(false);
        // console.log(data);
      } catch (e) {
        console.log(e);
        setLoading(false);
      }
      const { data } = await axios.get(
        "https://dummyjson.com/products?limit=100",
      );
      setProducts(data.products);
      setLoading(false);
      // console.log(data);
    };
    fetchProducts();
  }, []);
  if (Loading) return <ProductsSkeleton />;
  return (
    <div className="mt-20 max-w-5xl m-auto">
      <h2 className="text-black text-2xl font-display font-bold mb-6">
        Explore Our Collection
      </h2>
      <p className="text-secondary-text text-sm font-display mb-12">
        Find products that match your style, interests and everyday needs.
      </p>
      <div className="flex justify-between gap-4">
        <div className="w-1/5">
          <div className="mb-4">
            <h2 className="text-primary-text font-bold text-lg">Categories</h2>
            <div className="space-x-4 mt-4 items-center flex">
              <input
                className="form-checkbox h-5 w-5 text-primary focus:ring-primary"
                type="checkbox"
              />
              <span className="text-primary-text text-md/normal  ">
                Electronics
              </span>
            </div>
            <div className="space-x-4 mt-4 items-center flex">
              <input
                className="form-checkbox h-5 w-5 text-primary focus:ring-primary"
                type="checkbox"
              />
              <span className="text-primary-text text-md/normal  ">
                Fashion
              </span>
            </div>
            <div className="space-x-4 mt-4 items-center flex">
              <input
                className="form-checkbox h-5 w-5 text-primary focus:ring-primary"
                type="checkbox"
              />
              <span className="text-primary-text text-md/normal">Watches</span>
            </div>
            <div className="space-x-4 mt-4 items-center flex">
              <input
                className="form-checkbox h-5 w-5 text-primary focus:ring-primary"
                type="checkbox"
              />
              <span className="text-primary-text text-md/normal  ">
                Accessories
              </span>
            </div>

            <div className="mt-4 space-y-2">
              <h2 className="text-primary-text font-bold text-lg">Price</h2>
              <p className="text-secondary-text font-medium">$0 - $500</p>
            </div>

            <div className="mt-4 space-y-2">
              <h2 className="text-primary-text font-bold text-lg">Brand</h2>
              <div className="space-x-4 mt-4 items-center flex">
                <input
                  className="form-checkbox h-5 w-5 text-primary focus:ring-primary"
                  type="checkbox"
                />
                <span className="text-primary-text text-md/normal  ">Nova</span>
              </div>
              <div className="space-x-4 mt-4 items-center flex">
                <input
                  className="form-checkbox h-5 w-5 text-primary focus:ring-primary"
                  type="checkbox"
                />
                <span className="text-primary-text text-md/normal  ">Aero</span>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <h2 className="text-primary-text font-bold text-lg">Rating</h2>
              <div className="space-x-4 mt-4 items-center flex">
                <input
                  className="form-checkbox h-5 w-5 text-primary focus:ring-primary"
                  type="checkbox"
                />
                <span className="text-primary-text text-md/normal">4 &up</span>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <h2 className="text-primary-text font-bold text-lg">
                Availability
              </h2>
              <div className="space-x-4 mt-4 items-center flex">
                <input
                  className="form-checkbox h-5 w-5 text-primary focus:ring-primary"
                  type="checkbox"
                />
                <span className="text-primary-text text-md/normal">
                  In Stock
                </span>
              </div>
            </div>
            <p className="text-primary-accent mt-4 underline">
              <a href="#">Clear All Filters</a>
            </p>
          </div>
        </div>
        <div className="w-4/5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-6 gap-6 ">
            {products.length > 0 &&
              products.map((product) => (
                <ProductItem key={product.id} product={product} />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductList;
