import React, { useState, useEffect } from 'react';

const ProductDetail = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true); // Забезпечуємо, що Loading = true перед запитом
      
      // Запит до https://fakestoreapi.com/products/1
      const response = await fetch('https://fakestoreapi.com/products/1');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      
      // Оновлення стану
      setProduct(data);

    } catch (err) {
      // Обробка помилок
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 1. Використання useEffect для запуску fetchData лише один раз
  useEffect(() => {
    fetchData();
  }, []); // 2. Пустий масив залежностей забезпечує виконання лише при монтуванні

  if (loading) return <div className="loading-message">Завантаження даних товару...</div>;
  if (error) return <div className="error-message">Помилка завантаження: {error}</div>;
  if (!product) return null; // Якщо помилки немає, але й даних немає

  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} className="product-image" />
      <div className="product-info">
        <h3>{product.title}</h3>
        <p className="product-price">Ціна: ${product.price}</p>
        <p className="product-description">{product.description}</p>
      </div>
    </div>
  );
};

export default ProductDetail;