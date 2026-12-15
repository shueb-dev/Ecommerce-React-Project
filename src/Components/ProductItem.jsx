import React from "react";
import { Link } from "react-router-dom";

function ProductItem({ product }) {
  return (
    <Link
      to={`/product-details/${product.id}`}
      className="border-lg  border-secondary-text shadow-sm hover:shadow-lg transition-shadow duration-200 ease-in-out"
      key={product.id}
    >
      <img
        src={product.thumbnail}
        className="w-full h-55 object-cover rounded-md"
      />
      <div className="p-4">
        <h3 className="text-primary-text font-bold text-lg font-display">
          {product.title}
        </h3>
        <p className="text-primary-accent font-display text-xl mt-2">
          {product.category}
        </p>
        <div className="flex justify-between items-center mt-4 ">
          <span className="text-secondary-text text-sm">
            ${product.price.toFixed(0)}
          </span>
          <div className="text-secondary-text text-sm">
            {product.stock > 0 ? `${product.stock} In stock` : "Out Stock"}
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
  );
}

export default ProductItem;
