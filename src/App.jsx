import React, { useState, useEffect } from "react";
import GlobalStyle from "./components/GlobalStyle";
import Navbar from "./Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Solutions from "./pages/Solutions";
import Products from "./pages/Products";
import Portfolio from "./pages/Portfolio";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";

export default function App() {
  const [page, setPage] = useState("Home");

  useEffect(() => { 
    window.scrollTo({ top: 0, behavior: "smooth" }); 
  }, [page]);

  const renderPage = () => {
    switch (page) {
      case "Home": return <Home setPage={setPage} />;
      case "About": return <About setPage={setPage} />;
      case "Solutions": return <Solutions setPage={setPage} />;
      case "Products": return <Products setPage={setPage} />;
      case "Portfolio": return <Portfolio setPage={setPage} />;
      case "Careers": return <Careers />;
      case "Contact": return <Contact />;
      default: return <Home setPage={setPage} />;
    }
  };

  return (
    <>
      <GlobalStyle />
      <Navbar page={page} setPage={setPage} />
      <main>{renderPage()}</main>
      <Footer setPage={setPage} />
    </>
  );
}