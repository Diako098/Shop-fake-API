
import React, { useState } from 'react';
import axios from 'axios';

const PutProducts = () => {
   const [inputValues, setInputValues] = useState({
    id: "",
    title: "",
    category: "",
    description: "",
    price: "",
    image: "",
  });
    // ۲. تابع ارسال اطلاعات (حتماً باید داخل کامپوننت باشد تا inputValues را بشناسد)
  const putData = (event) => {
    event.preventDefault();
    
    // آدرس کامل API را وارد کردیم
    axios.put(`https://fakestoreapi.com/products/${inputValues.id}`, inputValues)
      .then((response) => {
        console.log(response);
        alert("تغیر  با موفقیت شد!");
      })
      .catch((error) => {
        console.log(error.message);
      });
  };

  // ۳. تابع تغییر اینپوت‌ها (با همان ساختار switch که داشتی)
  const onInputChange = (event) => {
    // نکته مهم: این تابع به name نیاز دارد
    switch(event.target.name){
      case "id":
        setInputValues({...inputValues, id: event.target.value});
        break;
      case "title":
        setInputValues({...inputValues, title: event.target.value});
        break;
      case "category":
        setInputValues({...inputValues, category: event.target.value});
        break;
      case "description":
        setInputValues({...inputValues, description: event.target.value});
        break;
      case "price":
        setInputValues({...inputValues, price: event.target.value});
        break;
      case "image":
        setInputValues({...inputValues, image: event.target.value});
        break;
      default:
        break;
    }
  };

return (
    <div className="formContainer"> 
      
      <h3 style={{ textAlign: 'center', marginBottom: '30px', width: '100%' }}>
        Edit a Product
      </h3>

      <form onSubmit={putData}>
         <input name='id' value={inputValues.id} onChange={onInputChange} placeholder='id' type="number" />
        <input name="title" value={inputValues.title} onChange={onInputChange} type="text" placeholder="Title" />
        <input name="category" value={inputValues.category} onChange={onInputChange} type="text" placeholder="Category" />
        <input name="description" value={inputValues.description} onChange={onInputChange} type="text" placeholder="Description" />
        <input name="price" value={inputValues.price} onChange={onInputChange} type="number" placeholder="Price" />
        <input name="image" onChange={onInputChange} type="file" style={{ padding: '10px 0' }} />
        
       {inputValues.id &&  inputValues.title && inputValues.category && inputValues.description && inputValues.price && inputValues.image && <button type="submit"> Edit Product List</button>}
      </form>

    </div>
  );
};


export default PutProducts;
