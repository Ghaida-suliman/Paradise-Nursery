import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import AboutUs from './AboutUs';
import ProductList from './ProductList';
import CartItem from './CartItem';

export default function App() {
  const [page, setPage] = useState('home');
  const cartCount = useSelector(state => state.cart.items.reduce((sum, item) => sum + item.quantity, 0));
  const goShop = () => { setPage('shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const goHome = () => { setPage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  return (
    <div className="app-shell">
      <header className="site-header">
        <button className="brand" onClick={goHome}><span className="brand-mark">✿</span><span>PARADISE <b>NURSERY</b></span></button>
        <nav><button onClick={goHome}>Home</button><button onClick={goShop}>Plants</button><button onClick={() => { setPage('home'); setTimeout(() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }), 0); }}>About</button></nav>
        <button className="cart-link" onClick={() => { setPage('cart'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Cart <span>{cartCount}</span></button>
      </header>
      {page === 'home' && <>
        <main className="hero">
          <div className="hero-content"><span className="eyebrow">GROW A HAPPIER HOME</span><h1>Bring the beauty<br/>of nature <em>inside.</em></h1><p>Discover beautiful plants that turn your space into a place to breathe, grow, and feel at home.</p><button className="primary-button" onClick={goShop}>Get Started <span>→</span></button><div className="hero-note">A greener everyday starts here.</div></div>
          <div className="hero-image" role="img" aria-label="Beautiful collection of indoor houseplants" />
        </main>
        <AboutUs />
        <div className="home-cta"><h2>Ready to find your new favourite plant?</h2><button className="primary-button" onClick={goShop}>Explore the collection →</button></div>
      </>}
      {page === 'shop' && <ProductList />}
      {page === 'cart' && <CartItem onContinueShopping={goShop} />}
      <footer className="site-footer"><span>✿ PARADISE NURSERY</span><p>Grow gently. Live beautifully.</p><small>© {new Date().getFullYear()} Paradise Nursery</small></footer>
    </div>
  );
}