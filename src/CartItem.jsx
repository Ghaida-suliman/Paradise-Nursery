import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

export default function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();
  const items = useSelector(state => state.cart.items);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!items.length) return (
    <section className="cart-page" id="cart">
      <div className="empty-cart"><span className="empty-icon">🪴</span><h2>Your cart is ready to grow</h2><p>You haven't added any plants yet.</p><button className="primary-button" onClick={onContinueShopping}>Explore plants</button></div>
    </section>
  );

  return (
    <section className="cart-page" id="cart">
      <div className="section-heading"><span className="eyebrow">YOUR SELECTION</span><h2>Shopping Cart</h2><p>{items.reduce((sum, item) => sum + item.quantity, 0)} plants in your cart</p></div>
      <div className="cart-layout">
        <div className="cart-list">
          {items.map(item => (
            <article className="cart-row" key={item.id}>
              <img src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=300&q=80`} alt={item.name} />
              <div className="cart-product"><h3>{item.name}</h3><p>${item.price.toFixed(2)} each</p><button className="remove-button" onClick={() => dispatch(removeItem(item.id))}>Remove</button></div>
              <div className="quantity-control"><button aria-label="Decrease quantity" onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}>−</button><span>{item.quantity}</span><button aria-label="Increase quantity" onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}>+</button></div>
              <strong className="line-total">${(item.price * item.quantity).toFixed(2)}</strong>
            </article>
          ))}
        </div>
        <aside className="order-summary"><h3>Order summary</h3><div><span>Subtotal</span><strong>${total.toFixed(2)}</strong></div><div><span>Delivery</span><span>Calculated at checkout</span></div><hr/><div className="summary-total"><span>Total</span><strong>${total.toFixed(2)}</strong></div><button className="primary-button checkout-button" onClick={() => window.alert('Thank you for shopping at Paradise Nursery!')}>Continue to checkout</button><button className="text-button" onClick={onContinueShopping}>Continue shopping</button></aside>
      </div>
    </section>
  );
}