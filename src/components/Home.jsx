import React from 'react';
import ProductDetail from '../components/ProductDetail'; // Для Завдання 3

const Home = () => {
  return (
    <div>
      <h1>👋 Ласкаво просимо на Головну сторінку!</h1>
      <p>Це базовий застосунок для демонстрації React Router та useEffect.</p>
      <hr />
      
      {/* Завдання 3: Відображення асинхронних даних */}
      <h2>🛒 Товар Демонстрації (Завдання 3)</h2>
      <ProductDetail />
    </div>
  );
};

export default Home;