import React, { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Layout from "./components/Layout/Layout";
import AnimatedBackground from "./components/Shared/AnimatedBackground";
import TerminalLoader from "./components/Shared/TerminalLoader";
import CustomCursor from "./components/Shared/CustomCursor";
import { ThemeProvider } from "./context/ThemeContext";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

// AnimatedRoutes component to handle location and AnimatePresence
const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <ThemeProvider>
      <div className="App relative min-h-screen text-foreground selection:bg-[#FF4D00]/30 selection:text-white">
        <CustomCursor />
        <AnimatePresence>
          {loading && <TerminalLoader onComplete={() => setLoading(false)} />}
        </AnimatePresence>

        {!loading && (
          <>
            <AnimatedBackground />
            <BrowserRouter>
              <Layout>
                <AnimatedRoutes />
              </Layout>
            </BrowserRouter>
          </>
        )}
      </div>
    </ThemeProvider>
  );
}

export default App;
