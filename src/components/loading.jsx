// مسیر: src/components/loading.jsx
import React from 'react';
import './loading.css'; // حتما استایل رو ایمپورت کن

export default function Loading() {
  return (
    <div className="loading-container">
      {/* این دیو همان دایره چرخان است */}
      <div className="loader-circle"></div>
      
      <p className="loading-text">در حال دریافت محصولات...</p>
    </div>
  );
}
