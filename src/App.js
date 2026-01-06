import axios from "axios";
import { Toaster } from "react-hot-toast";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "./redux-setup/store";
import { Provider } from "react-redux";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import Menu from "./shared/components/Layout/Menu";
import Header from "./shared/components/Layout/Header";
import Slider from "./shared/components/Layout/Slider";
import Banner from "./shared/components/Layout/Banner";
import Footer from "./shared/components/Layout/Footer";
import Home from "./pages/Home";
import Category from "./pages/Category";
import Search from "./pages/Search";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Success from "./pages/Success";
import NotFound from "./pages/NotFound";

const App = () => {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <BrowserRouter>
          <div>
            <Toaster position="top-right" toastOptions={{ duration: 1500 }} />
            <Header />
            {/*	Body	*/}
            <div id="body">
              <div className="container">
                <div className="row">
                  <div className="col-lg-12 col-md-12 col-sm-12">
                    <Menu />
                  </div>
                </div>
                <div className="row">
                  <div id="main" className="col-lg-8 col-md-12 col-sm-12">
                    <Slider />
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/Category-:id" element={<Category />} />
                      <Route path="/Search" element={<Search />} />
                      <Route
                        path="/ProductDetails-:id"
                        element={<ProductDetails />}
                      />
                      <Route path="/Cart" element={<Cart />} />
                      <Route path="/Success" element={<Success />} />
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                  </div>
                  <div id="sidebar" className="col-lg-4 col-md-12 col-sm-12">
                    <Banner />
                  </div>
                </div>
              </div>
            </div>
            {/*	End Body	*/}
            <Footer />
          </div>
        </BrowserRouter>
      </PersistGate>
    </Provider>
  );
};
export default App;
