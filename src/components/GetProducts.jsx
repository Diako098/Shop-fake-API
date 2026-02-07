// ۱. صفحه باز میشه.

// ۲. useEffect دستور میده تابع اجرا شه.

// ۳. isLoading روشنه، پس دایره می‌چرخه.

// ۴. axios میره اطلاعات رو میاره.

// ۵. اطلاعات میشینه توی products و isLoading خاموش میشه.

// ۶. ریکت دوباره صفحه رو می‌سازه و این بار لیست کارت‌ها رو با map نشون میده. 
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from './ProductCard';
import Loading from './Loading';

const GetProducts = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const getAllData = () => {
    console.log("در حال ارسال درخواست...");
    
    axios.get('https://fakestoreapi.com/products')
      .then(response => {
        console.log("ساختار کامل جواب:", response);
        const finalData = response.data ? response.data : response;
        
        setProducts(finalData);
        setIsLoading(false);
      })
      .catch(error => {
        console.log("ارور:", error.message);
        setIsLoading(false);
      });
  };

  useEffect(() => {
    getAllData();
  }, []);

  if (isLoading) return <Loading />;

  return (
    <div className="products-grid">
      {products?.length === 0 && <p>هیچ محصولی پیدا نشد!</p>}
      {products?.map((item) => (
        <ProductCard key={item.id} data={item} />
      ))}
    </div>
  );
};

export default GetProducts;