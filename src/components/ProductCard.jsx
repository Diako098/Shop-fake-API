import React from 'react';
import './ProductCard.css';

// حتماً آکولاد { } دور data باشه
const ProductCard = ({ data }) => {
  
  // لاگ بگیر ببینیم چی میاد (برای دیباگ)
  console.log("Card Data:", data);

  if (!data) return null;

  return (
    <div className="card-container">
      <img 
        src={data.image} 
        alt={data.title} 
        className="card-img" 
      />
      
      <h3 className="card-title">
        {/* چک میکنیم که title وجود داشته باشه تا ارور نده */}
        {data.title ? data.title.slice(0, 15) + "..." : "No Name"}
      </h3>

      <div className="card-category">
        <span>{data.category}</span>
      </div>
      
      <div className="card-footer">
        <span className="card-price">${data.price}</span>
        <button className="card-button">Add</button>
      </div>
    </div>
  );
};

export default ProductCard;