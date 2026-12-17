import React from "react";
import { FaUserCircle } from "react-icons/fa";
import { FiSearch } from "react-icons/fi";
import { IoCartOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
import Product from "../Pages/Product";
import useShop from "../ShopContext";

function Header() {
  const { products } = useShop();
  return (
    <div className="fixed top-0 left-0 right-0 bg-primary-background bg-opacity-60 z-10 shadow backdrop-blur-md">
      <div className="max-w-4xl flex  justify-between items-center p-2 md:p-4 m-auto">
        {/* Logo section  */}
        <div className="font-heading text-2xl font-black text-primary-accent cursor-pointer">
          <Link to="/" className="text-primary-text">
            NOVA
          </Link>
        </div>

        {/* LINKS SECTION  */}
        <div className="">
          <ul className="flex  md:gap-4 justify-between items-center">
            <Link
              to="/"
              className="text-primary-text font-display font-medium transition-colors hover:text-primary-accent cursor-pointer"
            >
              Home
            </Link>
            <Link
              to="/Shop"
              className="text-primary-text font-display font-medium transition-colors hover:text-primary-accent cursor-pointer"
            >
              Shop
            </Link>
            <Link
              to="/About"
              className="text-primary-text font-display font-medium transition-colors hover:text-primary-accent cursor-pointer"
            >
              About
            </Link>
            <Link
              to="/Contact"
              className="text-primary-text font-display font-medium transition-colors hover:text-primary-accent cursor-pointer"
            >
              Contact
            </Link>
          </ul>
        </div>

        {/* cart login section  */}
        <div className="flex gap-2 md:gap-4 justify-between items-center">
          <Link to="/Login" className="">
            <FaUserCircle className="text-3xl text-primary-text transition-colors hover:text-primary-accent" />
          </Link>

          <Link to="/Shop" className="">
            <FiSearch className="text-3xl text-primary-text transition-colors hover:text-primary-accent" />
          </Link>

          <Link to="/Cart" className="relative">
            <IoCartOutline className="text-3xl text-primary-text transition-colors hover:text-primary-accent" />
            <span className="absolute -top-2  -right-2 bg-primary-accent w-5 h-5 rounded-full flex items-center justify-center text-primary-background">
              {products.length}
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Header;
