import React from "react";
import useShop from "../ShopContext";

function Payment() {
  const { total, clearCart } = useShop();
  return (
    <div className="lg:w-1/3 mt-20 ml-4">
      <div className="border border-primary-accent rounded-lg p-4">
        <h1 className="text-primary-text mb-4 font-semibold">
          Choose Payment Method
        </h1>
        <div className="space-y-4">
          <label htmlFor="" className="flex items-center space-x-2">
            <input type="radio" className="text-primary-accent text-xl" />
            <span className="font-semibold">Cash On Delivery</span>
          </label>
          <label htmlFor="" className="flex items-center space-x-2">
            <input type="radio" className="text-primary-accent text-xl" />
            <span className="font-semibold">Card Payment</span>
          </label>
        </div>

        {/* subtotals and total  */}

        <div className="mt-6 border-t pt-6 space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-display text-primary-text font-semibold">
              Subtotal
            </h3>
            <p className="font-md text-secondary-text font-bold">{total}</p>
          </div>
          <div className="flex justify-between items-center">
            <h3 className="font-display text-primary-text font-semibold">
              Total
            </h3>
            <p className="font-md text-primary-accent font-bold">{total}</p>
          </div>
        </div>

        {/* cart button  */}
        <div
          onClick={() => clearCart()}
          className="bg-primary-accent py-2 px-2  font-semibold cursor-pointer rounded-lg mt-6 text-center  text-primary-background w-full shadow-md transition-colors hover:bg-primary-text duration-200 ease-in-out"
        >
          Proceed To CheckOut
        </div>
      </div>
    </div>
  );
}

export default Payment;
