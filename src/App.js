import React, { Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from "./About";

// Lazy load Home normally
const Home = React.lazy(() => import("./Home"));

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}