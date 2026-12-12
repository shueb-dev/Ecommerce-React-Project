import React, { useState } from "react";
import { GoTrash } from "react-icons/go";
import Payment from "./Payment";
import useShop from "../ShopContext";

function CartItems() {
  const { products, removeCart, updateProductQuantity } = useShop();

  return (
    <div className="max-w-4xl m-auto flex flex-col lg:flex-row p-4 lg-p-8 space-y-6 lg:space-y-0 space-x-6">
      <div className="flex-1">
        <h1 className="text-primary-text text-xl font-display mt-6 mb-6">
          {products.length > 0
            ? "Your Cart Items"
            : "Your cart is empty please go and add some products"}
        </h1>

        {products.map((product) => (
          <div className="flex items-start space-x-4 mb-6" key={product.id}>
            <img
              className="w-24 h-24 object-cover"
              src={product.thumbnail}
              alt="product-title"
            />

            {/* product details  */}

            <div className="flex flex-col flex-1 justify-between">
              <h3 className="text-lg text-primary-text font-semibold">
                {product.title}
              </h3>
              <p className="text-sm/relaxed text-secondary-text">
                {product.description}
              </p>
              {/* price and quantity section */}

              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center justify-between space-x-6">
                  <span className="text-xl font-semibold text-primary-accent">
                    ${product.price}
                  </span>
                  <div className="">
                    <label htmlFor="" className="text-sm font-semibold">
                      Quantity
                    </label>
                    <input
                      onChange={(e) =>
                        updateProductQuantity(product, e.target.value)
                      }
                      defaultValue={product.quantity}
                      type="number"
                      min={1}
                      className="w-16 border border-gray-300 font-semibold rounded-md shadow ml-4"
                    />
                  </div>
                </div>

                <button
                  onClick={() => removeCart(product)}
                  className="text-red-600 text-2xl  hover:text-red-800 transition-colors ease-in-out duration-200"
                >
                  <GoTrash />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Payment />
    </div>
  );
}

export default CartItems;
