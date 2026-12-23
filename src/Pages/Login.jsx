import React from "react";
import { Link, Navigate } from "react-router-dom";

function Login() {
  return (
    <div className="max-w-4xl m-auto mt-10 ">
      <div className="flex flex-col items-center justify-between">
        <h1 className="text-primary-accent text-2xl font-bold mb-4 ">
          Welcome Back
        </h1>
        <form className="p-6 space-y-4">
          <div className="flex flex-col space-y-2">
            <label className="text-primary-text font-bold" htmlFor="name">
              Email
            </label>
            <input
              className="border border-gray-300 rounded-md py-2 px-14  text-sm w-full"
              type="email"
              placeholder="enter your email"
            />
          </div>
          <div className="flex flex-col space-y-2">
            <label className="text-primary-text font-bold" htmlFor="name">
              Password
            </label>
            <input
              className="border border-gray-300 rounded-md py-2 px-14 text-sm w-full"
              type="password"
              placeholder="Enter your password"
            />
          </div>
          <div className="space-x-3 flex items-center">
            <input type="checkbox" />
            <span className="text-primary-text text-sm">Remember Me</span>
          </div>
          <a className="text-primary-accent underline" href="">
            Forget password
          </a>

          <button className="bg-primary-accent w-full font-semibold py-2 mt-4 rounded-md text-primary-background transition-colors hover:bg-primary-text">
            Login
          </button>

          <a className="text-primary-accent underline" href="">
            New here create? Create your account
          </a>
        </form>
      </div>
    </div>
  );
}

export default Login;
