import React from "react";

export const initialState = JSON.parse(localStorage.getItem("cart_items")) || {
  products: [],
  total: 0,
};

const ShopReducer = (state, action) => {
  const { type, payload } = action;

  switch (type) {
    case "ADD_TO_CART":
      return {
        ...state,
        products: payload.products,
      };
    case "REMOVE_FROM_CART":
      return {
        ...state,
        products: payload.products,
      };
    case "UPDATE_PRODUCT_QUANTITY":
      return {
        ...state,
        products: payload.products,
      };
    case "CALCULATE_TOTAL":
      return {
        ...state,
        total: payload.total,
      };
    case "CLEAR_CART":
      return initialState;
    default:
      throw new Error("Unknown Reducer");
  }
};

export default ShopReducer;
