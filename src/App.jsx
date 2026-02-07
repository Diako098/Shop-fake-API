import React, { use, useState } from 'react';
import './App.css';
import axios from "axios";
// components
import GetProducts from './components/GetProducts';
import AddProducts from './components/AddProducts';
import PutProducts from './components/PutProducts'; 
import DeleteProducts from './components/DeleteProducts';
// axios config
axios.defaults.baseURL="https://fakestoreapi.com/";
axios.interceptors.request.use((request) =>{
  console.log(request)
return request;
});
axios.interceptors.response.use((response)=>{
  console.log(response)
  return response.data;
})
const App = () => {
  const [showcomponents, setshowcomponents] = useState({
    get: false,
    add: false,
    put: false,
    delete: false,
  });
//مقدار شون رو به صوزت داینامیک عوض میکنه
  const btnhandler = (event) => {
    const name = event.target.name;
    setshowcomponents({
      ...showcomponents,
      [name]: !showcomponents[name] 
    });
  };

 
  return (
  
    <div className="mainContainer">
    <div className="menu-buttons"> 
      <button name="get" onClick={btnhandler}>Get Products</button>
      <button name="add" onClick={btnhandler}>Add Products</button>
      <button name="put" onClick={btnhandler}>Put Products</button>
      <button name="delete" onClick={btnhandler}>Delete Products</button>
    </div>
    
    <hr />

      {/* نمایش شرطی کامپوننت‌ها */}
      <div className="content">
        {showcomponents.get && <GetProducts />}
        {showcomponents.add && <AddProducts />}
        {showcomponents.put && <PutProducts />}
        {showcomponents.delete && <DeleteProducts />}
      </div>
    </div>
  );
}; 

export default App;