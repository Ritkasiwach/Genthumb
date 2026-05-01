import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LenisScroll from "./components/LenisScroll";
import HomePage from "./pages/HomePage";
import Generate from "./pages/Generate";
import Mygeneration from "./pages/MyGeneration";
import YtPreview from "./pages/YtPreview";
import Login from "./components/Login";
import { useEffect } from "react";
import {Toaster} from 'react-hot-toast'
export default function App() {
  const {pathname} = useLocation()
  useEffect(()=>{
    window.scrollTo(0,0)
  }),[pathname]
  return (
    <>
    <Toaster/>
      <LenisScroll />
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/generate" element={<Generate />} />
        <Route path="/generate/:id" element={<Generate />} />
        <Route path="/my-generation" element={<Mygeneration />} />
        <Route path="/preview" element={<YtPreview />} />
        <Route path="/login" element={<Login />} />

      </Routes>

      <Footer />
    </>
  );
}