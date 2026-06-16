import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import { CircularGallery } from './components/ui/circular-gallery';
import { GridAnimation } from './components/ui/mouse-following-line';
import Categories from './components/Categories';
import FeaturedProducts from './components/FeaturedProducts';
import StickyFooter from './components/ui/sticky-footer';
import ProductsPage from './pages/ProductsPage';
import BrandPage from './pages/BrandPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import AuthPage from './pages/AuthPage';
import AdminPage from './pages/AdminPage';
import ProfilePage from './pages/ProfilePage';
import OrderTrackingPage from './pages/OrderTrackingPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import SupportInquiryPage from './pages/SupportInquiryPage';
import TechStackPage from './pages/TechStackPage';
import CareersPage from './pages/CareersPage';
import ShippingInfoPage from './pages/ShippingInfoPage';
import ReturnPolicyPage from './pages/ReturnPolicyPage';
import FAQPage from './pages/FAQPage';
import PageTransition from './components/PageTransition';

import { AuthProvider } from './context/AuthContext';
import { ProductProvider } from './context/ProductContext';
import { SocketProvider } from './context/SocketContext'; // Import SocketProvider
import ScrollToTop from './components/ScrollToTop';
import Chatbot from './components/Chatbot';
import OffersDrawer from './components/OffersDrawer';
import { HelmetProvider } from 'react-helmet-async';
import SEO from './components/SEO';

const heroItems = [
  {
    common: 'iPhone 16 Pro Max',
    binomial: 'Apple',
    photo: { url: '/images/phones/apple-iphone-16-pro-max.jpg', text: 'Apple iPhone 16 Pro Max', by: 'Apple', pos: 'center top' },
  },
  {
    common: 'Galaxy S25 Ultra',
    binomial: 'Samsung',
    photo: { url: '/images/phones/samsung-galaxy-s25-ultra-sm-s938.jpg', text: 'Samsung Galaxy S25 Ultra', by: 'Samsung', pos: 'center top' },
  },
  {
    common: 'Pixel 9 Pro',
    binomial: 'Google',
    photo: { url: '/images/phones/google-pixel-9-pro-.jpg', text: 'Google Pixel 9 Pro', by: 'Google', pos: 'center top' },
  },
  {
    common: 'OnePlus 12',
    binomial: 'OnePlus',
    photo: { url: '/images/phones/oneplus-12.jpg', text: 'OnePlus 12', by: 'OnePlus', pos: 'center top' },
  },
  {
    common: 'Xiaomi 17 Ultra',
    binomial: 'Xiaomi',
    photo: { url: '/images/phones/xiaomi-17-ultra.jpg', text: 'Xiaomi 17 Ultra', by: 'Xiaomi', pos: 'center top' },
  },
  {
    common: 'iPhone 15 Pro Max',
    binomial: 'Apple',
    photo: { url: '/images/phones/apple-iphone-15-pro-max.jpg', text: 'Apple iPhone 15 Pro Max', by: 'Apple', pos: 'center top' },
  },
  {
    common: 'Galaxy S24 Ultra',
    binomial: 'Samsung',
    photo: { url: '/images/phones/samsung-galaxy-s24-ultra-5g-sm-s928-stylus.jpg', text: 'Samsung Galaxy S24 Ultra', by: 'Samsung', pos: 'center top' },
  },
];

const HomePage = () => (
  <PageTransition>
    <SEO
      title={null}
      description="Shop the latest iPhones, Samsung Galaxy, OnePlus, Google Pixel and more at MOBIO SMART HUB. AI-powered recommendations, 500+ phones, free shipping on orders above ₹50,000."
      url="/"
      type="website"
      jsonLd={{
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            name: 'MOBIO SMART HUB',
            url: 'https://www.mobiosmarthub.com',
            logo: 'https://www.mobiosmarthub.com/logo.png',
            sameAs: [
              'https://www.facebook.com/mobiosmarthub',
              'https://twitter.com/mobiosmarthub',
              'https://www.instagram.com/mobiosmarthub',
            ],
          },
          {
            '@type': 'WebSite',
            name: 'MOBIO SMART HUB',
            url: 'https://www.mobiosmarthub.com',
            potentialAction: {
              '@type': 'SearchAction',
              target: 'https://www.mobiosmarthub.com/products?q={search_term_string}',
              'query-input': 'required name=search_term_string',
            },
          },
        ],
      }}
    />
    {/* ── Hero Section ── */}
    <div
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background text-foreground"
    >
      {/* Grid Animation Background */}
      <div className="absolute inset-0 z-0 opacity-40" aria-hidden="true">
        <GridAnimation spacing={40} strokeLength={12} strokeWidth={1} />
      </div>

      {/* Heading */}
      <div className="z-10 text-center px-4 mb-6">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter">
          Discover Your{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
            Perfect Mobile
          </span>
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-muted-foreground md:text-xl">
          Explore the latest smartphones with AI-powered recommendations at MOBIO SMART HUB. 500+ phones from top brands at unbeatable prices.
        </p>
      </div>

      {/* 3D Circular Gallery */}
      <div className="z-10 w-full" style={{ height: 'calc(100vh - 280px)', minHeight: '350px', maxHeight: '500px' }}>
        <CircularGallery items={heroItems} radius={320} autoRotateSpeed={0.03} />
      </div>
    </div>
    <Categories />
    <FeaturedProducts />
  </PageTransition>
);

function App() {
  return (
    <HelmetProvider>
      <AuthProvider>
        <SocketProvider>
          <ProductProvider>
            <CartProvider>
              <Router>
                <div className="App">
                  <Routes>
                    {/* Admin Route (no navbar/footer) */}
                    <Route path="/admin" element={<AdminPage />} />

                    {/* Auth Route (no navbar/footer) */}
                    <Route path="/auth" element={<AuthPage />} />

                    {/* Main Routes (with navbar/footer) */}
                    <Route
                      path="/*"
                      element={
                        <>
                          <Navbar />
                          <main>
                            <Routes>
                              <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
                              <Route path="/products" element={<PageTransition><ProductsPage /></PageTransition>} />
                              <Route path="/brand/:brandName" element={<PageTransition><BrandPage /></PageTransition>} />
                              <Route path="/product/:id" element={<PageTransition><ProductDetailPage /></PageTransition>} />
                              <Route path="/cart" element={<PageTransition><CartPage /></PageTransition>} />
                              <Route path="/checkout" element={<PageTransition><CheckoutPage /></PageTransition>} />
                              <Route path="/profile" element={<PageTransition><ProfilePage /></PageTransition>} />
                              <Route path="/about" element={<PageTransition><AboutPage /></PageTransition>} />
                              <Route path="/contact" element={<PageTransition><ContactPage /></PageTransition>} />
                              <Route path="/order-tracking/:orderId" element={<PageTransition><OrderTrackingPage /></PageTransition>} />
                              <Route path="/support" element={<PageTransition><SupportInquiryPage /></PageTransition>} />
                              <Route path="/tech-stack" element={<PageTransition><TechStackPage /></PageTransition>} />
                              <Route path="/careers" element={<PageTransition><CareersPage /></PageTransition>} />
                              <Route path="/shipping-info" element={<PageTransition><ShippingInfoPage /></PageTransition>} />
                              <Route path="/return-policy" element={<PageTransition><ReturnPolicyPage /></PageTransition>} />
                              <Route path="/faqs" element={<PageTransition><FAQPage /></PageTransition>} />
                            </Routes>
                          </main>
                          <StickyFooter />
                          <ScrollToTop />
                          <Chatbot />
                          <OffersDrawer />
                        </>
                      }
                    />
                  </Routes>
                </div>
              </Router>
            </CartProvider>
          </ProductProvider>
        </SocketProvider>
      </AuthProvider>
    </HelmetProvider>
  );
}

export default App;
