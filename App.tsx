/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Instagram, Facebook, Phone, Mail, Menu, X, Heart } from 'lucide-react';
import { useState, useEffect } from 'react';
import { PRODUCTS, GALLERY_IMAGES } from './constants';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="bg-chocolate-dark text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-3xl">🍫</span>
            <span className="font-serif text-2xl font-bold tracking-tight">Achuma</span>
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors hover:text-accent ${
                    location.pathname === link.path ? 'text-accent border-b-2 border-accent rounded-none' : 'text-white/80'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-accent focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-chocolate-dark/95 backdrop-blur-sm border-t border-white/10"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-medium text-white hover:bg-chocolate-light/50 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-chocolate-dark text-white py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
        <div>
          <h3 className="font-serif text-2xl mb-4">Achuma Chocolate Shop</h3>
          <p className="text-white/60 leading-relaxed">
            Crafting sweet moments with premium homemade chocolates since 2020. Every bite is a journey of love.
          </p>
        </div>
        <div>
          <h3 className="font-serif text-xl mb-4">Quick Links</h3>
          <ul className="space-y-2 text-white/60">
            <li><Link to="/products" className="hover:text-accent">Our Menu</Link></li>
            <li><Link to="/gallery" className="hover:text-accent">Gallery</Link></li>
            <li><Link to="/about" className="hover:text-accent">Our Story</Link></li>
            <li><Link to="/contact" className="hover:text-accent">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-serif text-xl mb-4">Connect With Us</h3>
          <div className="flex justify-center md:justify-start space-x-6">
            <a href="#" className="text-white/60 hover:text-accent transition-colors"><Instagram size={24} /></a>
            <a href="#" className="text-white/60 hover:text-accent transition-colors"><Facebook size={24} /></a>
            <a href="https://wa.me/919514761822" className="text-white/60 hover:text-accent transition-colors"><Phone size={24} /></a>
          </div>
          <p className="mt-6 text-white/40 text-sm">© 2026 Achuma Chocolate Shop. All rights reserved.</p>
        </div>
      </div>
    </div>
  </footer>
);

const Home = () => (
  <div className="overflow-hidden">
    {/* Hero Section */}
    <section className="relative h-[80vh] flex items-center justify-center text-center px-4">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=1920&q=80" 
          alt="Chocolate Background" 
          className="w-full h-full object-cover brightness-50"
          referrerPolicy="no-referrer"
        />
      </div>
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-3xl"
      >
        <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight">
          Sweet Moments with <br />
          <span className="text-accent italic">Chocolate ❤️</span>
        </h1>
        <p className="text-xl text-white/90 mb-10 font-light tracking-wide">
          Delicious homemade chocolates & snacks prepared with love and premium ingredients.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            to="/products" 
            className="bg-accent hover:bg-accent/90 text-white px-8 py-4 rounded-full text-lg font-medium transition-all transform hover:scale-105 shadow-xl"
          >
            View Products
          </Link>
          <Link 
            to="/contact" 
            className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border border-white/30 px-8 py-4 rounded-full text-lg font-medium transition-all"
          >
            Order Now
          </Link>
        </div>
      </motion.div>
    </section>

    {/* Featured Section */}
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif mb-4">Why Choose Achuma?</h2>
          <div className="w-24 h-1 bg-accent mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { title: 'Homemade Love', desc: 'Every piece is handcrafted in our kitchen with the finest care.', icon: <Heart className="text-accent" size={40} /> },
            { title: 'Premium Quality', desc: 'We use only high-grade cocoa and fresh ingredients for the best taste.', icon: <ShoppingBag className="text-accent" size={40} /> },
            { title: 'Fresh Daily', desc: 'Our chocolates are made fresh every day to ensure maximum flavor.', icon: <span className="text-4xl">✨</span> },
          ].map((feature, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-warm-bg border border-chocolate-light/10 text-center shadow-sm"
            >
              <div className="mb-6 flex justify-center">{feature.icon}</div>
              <h3 className="text-2xl font-serif mb-4">{feature.title}</h3>
              <p className="text-chocolate-dark/70 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

const Products = () => (
  <div className="py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-serif mb-4">Our Chocolates</h1>
        <p className="text-chocolate-light italic text-lg">Indulge in our sweet collection</p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {PRODUCTS.map((product) => (
          <motion.div 
            key={product.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="group bg-white rounded-[2rem] overflow-hidden shadow-md border border-chocolate-light/5"
          >
            <div className="relative h-64 overflow-hidden">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-chocolate-dark font-bold px-4 py-2 rounded-full shadow-lg">
                ₹{product.price}
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-serif mb-2">{product.name}</h3>
              <p className="text-chocolate-dark/60 mb-6 line-clamp-2">{product.description}</p>
              <a 
                href={`https://wa.me/919514761822?text=Hi, I want to order ${product.name}`}
                className="inline-flex items-center space-x-2 text-accent font-semibold hover:underline"
              >
                <span>Order on WhatsApp</span>
                <Phone size={16} />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

const Gallery = () => (
  <div className="py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-serif mb-4">Gallery</h1>
        <p className="text-chocolate-light italic text-lg">A visual treat of our creations</p>
      </div>
      
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {GALLERY_IMAGES.map((img, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="break-inside-avoid rounded-2xl overflow-hidden shadow-lg border-4 border-white"
          >
            <img 
              src={img} 
              alt={`Gallery ${i}`} 
              className="w-full hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

const About = () => (
  <div className="py-20">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white p-12 md:p-20 rounded-[3rem] shadow-xl border border-chocolate-light/10">
        <h1 className="text-5xl font-serif mb-8 text-center">Our Story</h1>
        <div className="space-y-6 text-lg leading-relaxed text-chocolate-dark/80">
          <p>
            Welcome to <span className="font-serif font-bold text-chocolate-light">Achuma Chocolate Shop</span>! 
            What started as a small passion project in our home kitchen has blossomed into a beloved local destination for chocolate lovers.
          </p>
          <p>
            We believe that chocolate is more than just a sweet treat—it's a way to celebrate, to comfort, and to show love. That's why we prepare every batch of our fresh homemade chocolates with the same care we would for our own family.
          </p>
          <div className="py-8">
            <img 
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80" 
              alt="Chocolate Making" 
              className="rounded-3xl shadow-lg w-full h-80 object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <p>
            Our commitment is simple: <span className="italic">Best quality and taste guaranteed.</span> We source the finest cocoa beans and combine them with fresh, natural ingredients to create flavors that are both classic and innovative.
          </p>
          <p className="text-center font-serif text-2xl text-accent pt-6">
            Thank you for being part of our sweet journey! ❤️
          </p>
        </div>
      </div>
    </div>
  </div>
);

const Contact = () => (
  <div className="py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h1 className="text-5xl font-serif mb-8">Get in Touch</h1>
          <p className="text-xl text-chocolate-dark/70 mb-12">
            Have a special request or want to place a bulk order? We'd love to hear from you!
          </p>
          
          <div className="space-y-8">
            <div className="flex items-start space-x-6">
              <div className="bg-accent/10 p-4 rounded-2xl text-accent">
                <Phone size={28} />
              </div>
              <div>
                <h3 className="font-serif text-xl mb-1">Phone</h3>
                <p className="text-lg">+91 9514761822</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-6">
              <div className="bg-accent/10 p-4 rounded-2xl text-accent">
                <Mail size={28} />
              </div>
              <div>
                <h3 className="font-serif text-xl mb-1">Email</h3>
                <p className="text-lg">viji070693@gmail.com</p>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <a 
              href="https://wa.me/919514761822" 
              className="inline-flex items-center space-x-3 bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 rounded-full text-lg font-bold transition-all shadow-lg"
            >
              <span>Order on WhatsApp</span>
              <Phone size={24} />
            </a>
          </div>
        </div>

        <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-chocolate-light/5">
          <h2 className="text-3xl font-serif mb-6">Send a Message</h2>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-medium text-chocolate-dark/60 mb-2 uppercase tracking-wider">Name</label>
              <input type="text" className="w-full bg-warm-bg border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-accent" placeholder="Your Name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-chocolate-dark/60 mb-2 uppercase tracking-wider">Email</label>
              <input type="email" className="w-full bg-warm-bg border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-accent" placeholder="your@email.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-chocolate-dark/60 mb-2 uppercase tracking-wider">Message</label>
              <textarea rows={4} className="w-full bg-warm-bg border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-accent" placeholder="How can we help you?"></textarea>
            </div>
            <button className="w-full bg-chocolate-dark text-white py-4 rounded-xl font-bold hover:bg-chocolate-light transition-colors shadow-lg">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
);

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col selection:bg-accent selection:text-white">
        <Navbar />
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </AnimatePresence>
        </main>
        <Footer />
        
        {/* Floating WhatsApp Button */}
        <a 
          href="https://wa.me/919514761822"
          className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform animate-bounce"
          title="Order on WhatsApp"
        >
          <Phone size={32} />
        </a>
      </div>
    </Router>
  );
}
