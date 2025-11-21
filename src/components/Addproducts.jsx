import React, { useState } from 'react'
import { addProduct } from "../services/api";
const Addproducts = () => {

 const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
   
  });
    
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addProduct(form);
  };

    return (
        <>
            <div className='container  p-5'>
                <h2 className='text-center text-2xl  text-red-600'>Add products</h2>
             <div className='items-center px-5'>
                    <form >
                        <input className='p-5 w-full  bg-white  border border-black' name="id" placeholder="ID" onChange={handleChange}  /><br/>
                        <input className='p-5 w-full  bg-white border border-black ' name="name" placeholder="Name" onChange={handleChange} /><br/>
                        <input className='p-5 w-full  bg-white border border-black' name="category" placeholder="Category" onChange={handleChange} /><br/>
                        <input className='p-5 w-full  bg-white border border-black' name="price" placeholder="Price" onChange={handleChange} /><br/>
                        <input className='p-5 w-full  bg-white border border-black' name="stock" placeholder="Stock" onChange={handleChange} /><br/>
                        <button className='p-5  border border-amber-200'  onClick={handleSubmit}>Submit</button>
                    </form>
             </div>

            </div>
        </>
    )
}

export default Addproducts