import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ProductDetailsSkeleton from "./ProductDetailsSkeleton";
import { useContext } from "react";
import { ShopContext } from "../ShopContext";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [mainImage, setMainImage] = useState();

  const context = useContext(ShopContext);

  useEffect(() => {
    const getProduct = async () => {
      try {
        const { data } = await axios.get(
          `https://dummyjson.com/products/${id}`,
        );
        setProduct(data);
        setMainImage(data.thumbnail);
        // console.log(data);
      } catch (e) {
        console.log(e);
      }
    };
    getProduct();
  }, [id]);

  if (!product) return <ProductDetailsSkeleton />;
  return (
    product && (
      <div className="max-w-4xl p-4 md:8 m-auto">
        <button
          className="bg-primary-accent py-2 px-4 font-semibold rounded-md shadow shadow:md transition-colors ease-in-out duration-200 hover:bg-primary-text text-white text-xl cursor-pointer"
          onClick={() => navigate(-1)}
        >
          ←Go Back
        </button>
        <h2 className="text-xl font-semibold font-heading mt-4">
          {product.title}
        </h2>
        <div className="md:flex">
          {/* product image and gallery  */}
          <div className="md:w-1/2 mt-4 pr-4">
            <img
              className="w-full h-96 bg-white shadow-lg"
              src={mainImage}
              alt="productMain-image"
            />

            <div className="mt-4 space-x-4 overflow-hidden flex">
              {product.images.map((Image, idx) => (
                <img
                  className="bg-secondary-background w-24 h-24 shadow"
                  onClick={() => setMainImage(Image)}
                  src={Image}
                  key={idx}
                  alt="product-image"
                />
                // console.log(Image);
              ))}
            </div>
          </div>

          {/* product details section  */}

          <div className="md:w-1/2 ml-4">
            <p className="text-secondary-text text-sm/relaxed ">
              {product.description}
            </p>
            <div className="flex justify-between items-center mt-6 ">
              <span className="text-primary-accent text-xl  font-bold">
                ${product.price.toFixed(0)}
              </span>
              <div className="text-secondary-text text-md">
                {product.stock > 0 ? `${product.stock} In stock` : "Out Stock"}
              </div>
            </div>
            <div className="mt-6">
              <span className="text-yellow-300">
                {"★".repeat(Math.round(product.rating))}
              </span>
              <span className="text-gray-400">
                {"★".repeat(Math.round(5 - product.rating))}
              </span>
            </div>

            <button
              onClick={() => context.addToCart(product)}
              className="bg-primary-accent py-2 px-4 font-semibold rounded-md shadow shadow:md transition-colors ease-in-out duration-200 hover:bg-primary-text text-white text-xl cursor-pointer mt-6"
            >
              Add Cart
            </button>
          </div>
        </div>
      </div>
    )
  );
}

export default ProductDetails;
