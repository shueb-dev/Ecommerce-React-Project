import { createContext, useContext, useEffect, useReducer } from "react";
import ShopReducer, { initialState } from "./ShopReducer";

export const ShopContext = createContext(initialState);

export const ShopProvider = ({ children }) => {
  const [state, dispatch] = useReducer(ShopReducer, initialState);

  //  add cart product to local storage

  useEffect(() => {
    localStorage.setItem(
      "cart_items",
      JSON.stringify({ total: state.total, products: state.products }),
    );
  });

  //   calculate Total function

  const calculateTotalPrice = (products) => {
    let total = 0;

    products.forEach((product) => {
      total += product.price * product.quantity;
    });

    dispatch({
      type: "CALCULATE_TOTAL",
      payload: {
        total,
      },
    });
  };

  //   add to cart function

  const addToCart = (product) => {
    const productIndex = state.products.findIndex((p) => p.id === product.id);

    let updatedProduct = [...state.products];

    // if product does not exists

    if (productIndex === -1) {
      updatedProduct = [
        ...updatedProduct,
        {
          ...product,
          quantity: 1,
        },
      ];

      //   if the product exists add and update
    } else {
      updatedProduct[productIndex] = {
        ...updatedProduct[productIndex],
        quantity: updatedProduct[productIndex].quantity + 1,
      };
    }

    // calculateTotalPrice
    calculateTotalPrice(updatedProduct);

    dispatch({
      type: "ADD_TO_CART",
      payload: {
        products: updatedProduct,
      },
    });
  };

  //   update Product quantity function

  const updateProductQuantity = (product, newQuantity) => {
    const productIndex = state.products.findIndex(
      (pro) => pro.id === product.id,
    );

    let updatedProduct = [...state.products];

    if (newQuantity < 0) {
      updatedProduct = updatedProduct.filter((pro) => pro.id !== product.id);
    } else {
      updatedProduct[productIndex] = {
        ...updatedProduct[productIndex],
        quantity: newQuantity,
      };
    }

    // call the calculate total function
    calculateTotalPrice(updatedProduct);

    dispatch({
      type: "UPDATE_PRODUCT_QUANTITY",
      payload: {
        products: updatedProduct,
      },
    });
  };

  //   remove cart function

  const removeCart = (product) => {
    const updatedProduct = state.products.filter(
      (pro) => pro.id !== product.id,
    );

    // call calculate total function
    calculateTotalPrice(updatedProduct);

    dispatch({
      type: "REMOVE_FROM_CART",
      payload: {
        products: updatedProduct,
      },
    });
  };

  //   clear cart function

  const clearCart = () => {
    dispatch({
      type: "CLEAR_CART",
      payload: {},
    });
  };

  const value = {
    products: state.products,
    total: state.total,
    addToCart,
    removeCart,
    updateProductQuantity,
    clearCart,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

const useShop = () => {
  const context = useContext(ShopContext);
  //   console.log(context);
  if (context === undefined) {
    throw new Error("Context must be inside the shopContext");
  }

  return context;
};
export default useShop;
