import React from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from './CartSlice';

const products = [
  { id: 1, name: 'Monstera Deliciosa', category: 'Air Purifying', price: 28, image: 'photo-1614594975525-e45190c55d0b', description: 'Iconic split leaves for a tropical touch.' },
  { id: 2, name: 'Snake Plant', category: 'Air Purifying', price: 22, image: 'photo-1593691509543-c55fb32e5cee', description: 'A resilient, low-maintenance favourite.' },
  { id: 3, name: 'Peace Lily', category: 'Air Purifying', price: 26, image: 'photo-1593691509543-c55fb32e5cee', description: 'Elegant white blooms and lush foliage.' },
  { id: 4, name: 'Golden Pothos', category: 'Easy Care', price: 18, image: 'photo-1497250681960-ef046c08a56e', description: 'Trailing heart-shaped leaves that glow.' },
  { id: 5, name: 'ZZ Plant', category: 'Easy Care', price: 24, image: 'photo-1501004318641-b39e6451bec6', description: 'Glossy foliage that thrives with little fuss.' },
  { id: 6, name: 'Jade Plant', category: 'Easy Care', price: 16, image: 'photo-1485955900006-10f4d324d411', description: 'A charming succulent for sunny spots.' },
  { id: 7, name: 'Calathea Orbifolia', category: 'Decorative', price: 32, image: 'photo-1509423350716-97f9360b4e09', description: 'Beautiful patterned leaves make a statement.' },
  { id: 8, name: 'Rubber Plant', category: 'Decorative', price: 30, image: 'photo-1509423350716-97f9360b4e09', description: 'Bold, sculptural leaves for your space.' },
  { id: 9, name: 'Bird of Paradise', category: 'Decorative', price: 45, image: 'photo-1494438639946-1ebd1d20bf85', description: 'A dramatic plant with a tropical feel.' }
];

const categories = ['Air Purifying', 'Easy Care', 'Decorative'];

export default function ProductList() {
  const dispatch = useDispatch();
  return (
    <section className="shop-section" id="shop">
      <div className="section-heading">
        <span className="eyebrow">THE PLANT COLLECTION</span>
        <h2>Find your kind of green</h2>
        <p>Thoughtfully picked plants to make every corner feel alive.</p>
      </div>
      {categories.map(category => (
        <div className="category-block" key={category}>
          <h3>{category}</h3>
          <div className="product-grid">
            {products.filter(product => product.category === category).map(product => (
              <article className="product-card" key={product.id}>
                <img src={`https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=700&q=80`} alt={product.name} />
                <div className="product-info">
                  <span className="product-category">{product.category}</span>
                  <h4>{product.name}</h4>
                  <p>{product.description}</p>
                  <div className="product-bottom">
                    <strong>${product.price.toFixed(2)}</strong>
                    <button className="add-button" onClick={() => dispatch(addItem(product))}>Add to cart</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}