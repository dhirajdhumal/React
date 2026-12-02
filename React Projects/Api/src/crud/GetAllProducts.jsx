import React, { useEffect, useState } from 'react'

const GetAllProducts = () => {
    const [products, setProducts] = useState([]);


    useEffect(()=>{
        fetch('http://localhost:3000/products')
        .then(res=>res.json())
        .then(data=>setProducts(data));
    });

  return (
    <>
    <div style={{display:'flex',  justifyContent:'center', alignItems:'center', gap:'20px', flexWrap:'wrap'}}>
    { 
        products.map((product)=>(
            <div>
                <h3>Product info: {product.id}-{product.name}</h3>
                <h4>Price: {product.price}</h4>
                <h4>Category: {product.category}</h4>
                <h1>Product-Id: {product.pid}</h1>
            </div>
        ))
    }
    </div>
    </>
  )
}

export default GetAllProducts
