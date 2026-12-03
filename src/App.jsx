import React from "react";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import { Outlet } from "react-router-dom";

function App() {
  return (
    <div className="max-w-4xl m-auto pt-16">
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}

export default App;
