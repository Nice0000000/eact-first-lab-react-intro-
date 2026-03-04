import React from 'react';
import './Main.css';

const Main = () => {
  return (
    <main className="main-container">
      <div className="content-card">
        <h1 className="main-title">Ласкаво просимо!</h1>
        <button className="main-button" onClick={() => alert('Кнопка натиснута!')}>
          Дізнатися більше
        </button>
      </div>
    </main>
  );
};

export default Main;