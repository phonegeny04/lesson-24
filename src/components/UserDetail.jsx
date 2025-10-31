import React from 'react';
import { useParams } from 'react-router-dom'; // 1. Імпорт useParams

const UserDetail = () => {
  // 2. Отримання динамічного параметра 'userId'
  const { userId } = useParams(); 

  return (
    <div className="user-detail">
      <h2>Деталі користувача</h2>
      {/* 3. Виведення отриманого ID */}
      <p>
        ID Користувача: <span style={{ fontWeight: 'bold', color: '#3f51b5' }}>{userId}</span>
      </p>
      <p>Тут мають завантажуватися дані користувача з ID: {userId}.</p>
    </div>
  );
};

export default UserDetail;