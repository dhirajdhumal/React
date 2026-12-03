import React, { useEffect, useState } from 'react'

const GetProducts = () => {
    const [products, setProducts] = useState([]);


    useEffect(()=>{
        fetch('http://localhost:3000/products')
        .then(res=>res.json())
        .then(data=>setProducts(data));
    });

    function deleteProduct(id){
        fetch(`http://localhost:3000/products/${id}`,{
            method: 'DELETE',
        })
        .then(alert=>alert("Product deleted successfully"));
    }  
    
    function editProduct(id){

    }

  return (
    <>
    <div style={{display:'flex',  justifyContent:'center', alignItems:'center', gap:'20px', flexWrap:'wrap'}}>
    { 
        products.map((product)=>(
            <div>
                <h3>Product info: {product.id}-{product.name}</h3>
                <h4>Price: {product.price}</h4>
                <h4>Category: {product.category}</h4>
                <div style={{display:'flex',  justifyContent:'center', alignItems:'center', gap:'20px', flexWrap:'wrap'}}>
                    <button onClick={()=>deleteProduct(product.id)}>Delete</button>
                    <button>Edit</button>
                </div>
            </div>
        ))
    }
    </div>
    </>
  )
}

export default GetProducts