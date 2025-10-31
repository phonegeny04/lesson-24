import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import UserDetail from './components/UserDetail';
import ProductDetail from './components/ProductDetail'; // Для Завдання 3
import './App.css'; 

const App = () => {
  return (
    <BrowserRouter> 
      <div className="app-container">
        {/* Навігація */}
        <nav className="nav-menu">
          <Link to="/">Головна</Link>
          <Link to="/about">Про нас</Link>
          <Link to="/contact">Контакти</Link>
          {/* Посилання для демонстрації Завдання 2 */}
          <Link to="/user/7">Користувач 7</Link> 
          <Link to="/user/15">Користувач 15</Link> 
        </nav>

        <div className="content-area">
          {/* Routes */}
          <Routes>
            {/* Завдання 1: Базова маршрутизація */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />

            {/* Завдання 2: Динамічні параметри */}
            <Route path="/user/:userId" element={<UserDetail />} />
            
            {/* Додатковий маршрут для демонстрації ProductDetail */}
            <Route path="/product" element={<ProductDetail />} />
            
            {/* Обробка 404 (Не обов'язково, але гарна практика) */}
            <Route path="*" element={<h1>404 | Сторінку не знайдено</h1>} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;