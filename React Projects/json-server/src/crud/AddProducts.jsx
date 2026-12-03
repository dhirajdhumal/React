import React, { useState } from 'react'

const AddProducts = () => {
    const [name, setName] = useState();
    const [price, setPrice] = useState();
    const [category, setCategory] = useState();

    function addProduct(e){
        e.preventDefault();
        const newProduct = {
            name: name,
            price: Number(price),
            category: category
        }

        fetch("http://localhost:3000/products",{
            method: "POST",
            headers: {
                "Content-Type": "application/JSON"
            },
            body: JSON.stringify(newProduct)
        })
        .then(res=> res.json())
        .then(data=>console.log(data))
        .catch(err=>console.log(err));
    }

  return (
    <form onSubmit={addProduct}>
      <input type="text" placeholder="Product Name" onChange={(e)=>setName(e.target.value)} />
      <input type="number" placeholder="Price" onChange={(e)=>setPrice(e.target.value)} />
      <input type="text" placeholder="Category" onChange={(e)=>setCategory(e.target.value)} />
      <button type="submit">Add Product</button>
    </form>
  )
}

export default AddProducts
