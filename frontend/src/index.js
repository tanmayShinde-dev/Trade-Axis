import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import HomePage from './landing_page/home/HomePage.js';
import Signup from './landing_page/signup/Signup.js';
import AboutPage from './landing_page/about/AboutPage.js';
import ProductPage from './landing_page/products/ProductsPage.js';
import PricingPage from './landing_page/pricing/PricingPage.js';
import SupportPage from './landing_page/support/SupportPage.js';
import Login from "./landing_page/login/Login.js";
import GuestRoute from "./landing_page/GuestRoute";
import NotFound from './landing_page/NotFound.js';
import "@fortawesome/fontawesome-free/css/all.min.css";


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/signup" element={
        <>
          <HomePage />

          <GuestRoute>
            <Signup />
          </GuestRoute>
        </>
      } />

      <Route path="/login" element={
        <>
          <HomePage />

          <GuestRoute>
            <Login />
          </GuestRoute>
        </>
      } />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/product" element={<ProductPage />} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/support" element={<SupportPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
