
import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import GalleryPage from './pages/GalleryPage';
import EventsPage from './pages/EventsPage';
import AwardsPage from './pages/AwardsPage';
import ReviewsPage from './pages/ReviewsPage';
import ReviewDetailPage from './pages/ReviewDetailPage';
import ContactPage from './pages/ContactPage';
import CustomCursor from './components/CustomCursor';
import ScrollToTop from './components/ScrollToTop';

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
     <main key={location.pathname} className="animate-page-fade-in">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/awards" element={<AwardsPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/reviews/:reviewId" element={<ReviewDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
  );
}

const App: React.FC = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="bg-beige text-charcoal font-inter">
        <CustomCursor />
        <Header />
        <AnimatedRoutes />
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;
