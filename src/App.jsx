import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import './App.css'
import Navbar from './component/Navbar'
import Hero from './pages/Hero'
import Service from './pages/Service'
import Features from './pages/Features'
import Products from './pages/Products'
import Blog from './pages/Blog'
import Contact from './pages/Contact'
import Footer from './component/Footer'
import RevealOnScroll from './component/RevealOnScroll'
import LoadingScreen from './component/LoadingScreen'
import Login from './pages/Login'
import Register from './pages/Register'
import ComingSoon from './pages/ComingSoon'
import { Box } from '@mui/material'

function HomePage() {
  return (
    <>
    {/* Home page */}
      <Box id="home">
        <Hero />
      </Box>
      <Box id="service">
        <RevealOnScroll direction="up">
          <Service />
        </RevealOnScroll>
      </Box>
      <Box id="features">
        <RevealOnScroll direction="up">
          <Features />
        </RevealOnScroll>
      </Box>
      <Box id="product">
        <RevealOnScroll direction="up">
          <Products />
        </RevealOnScroll>
      </Box>
      <Box id="blog">
        <RevealOnScroll direction="up">
          <Blog />
        </RevealOnScroll>
      </Box>
      <Box id="contact">
        <RevealOnScroll direction="up">
          <Contact />
        </RevealOnScroll>
      </Box>
      <RevealOnScroll direction="up">
        <Footer />
      </RevealOnScroll>
    </>
  )
}

function App() {
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    // Stop the browser from restoring the previous scroll position on reload.
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    // Force scroll to the very top on every fresh load/reload.
    window.scrollTo(0, 0);

    // Show the spinner for 2 seconds before revealing the site.
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Scroll to top whenever the route changes (e.g. navigating to /login).
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <LoadingScreen visible={loading} />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/coming-soon" element={<ComingSoon />} />
      </Routes>
    </>
  )
}

export default App
