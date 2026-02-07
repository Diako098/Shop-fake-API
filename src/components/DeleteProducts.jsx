import React, {useState} from 'react';
import axios from 'axios';

const DeleteProducts = () => {
  const deleteData = (event) => {
    event.preventDefault();
     axios.delete(`https://fakestoreapi.com/products/${inputValues}`)
       .then((response) => {
        console.log(response);
        alert("محصول با موفقیت حذف شد!");
      })
      .catch((error) => {
        console.log(error.message);
      });
  };
  const [inputValues, setInputValue] = useState("");
 
  return (
    <form onSubmit={deleteData}>
      <h3 style={{ textAlign: 'center', marginBottom: '30px', width: '100%' }}>
        Delete Product
      </h3>

      <p style={{ marginBottom: '15px', color: '#666', fontSize: '14px' }}>
        Enter the ID of the product you want to remove:
      </p>

      <input value={inputValues} onChange={event => setInputValue(event.target.value)} type="number" placeholder="Product ID" />
      
      {inputValues && <button type="submit">Delete Product</button>}
 
      
      
    </form>
  );
};

export default DeleteProducts;