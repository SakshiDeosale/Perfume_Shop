import React, { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProductPage from "./pages/ProductPage";
import "./App.css";

const App = () => {
  return (
    <div>
      <Navbar />
      {/* Suspense can be used for lazy loading */}
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/product/:id" component={ProductPage} />
        </Routes>
      </Suspense>
    </div>
  );
};

export default App;
