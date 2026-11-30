import React, { useEffect, useState } from "react";

const Product = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => setData(data));
  }, []);

  let categoryFilter = data.filter((product)=>product.category === search);

  return (
    <>
    Search: <input type="text" value={search} onChange={(e)=>setSearch(e.target.value)}/>
    <select value={search} onChange={(e)=>setSearch(e.target.value)}>
      <option value="men's clothing">Mens</option>
      <option value="women's clothing">Womens</option>
      <option value="jewelery">Jewelery</option>
      <option value="electronics">Electronics</option>
    </select>
    <div style={{display: "flex", justifyContent: "space-around", alignItems: "center", flexWrap: "wrap", gap:"20px"}}>
      {search ? 
      categoryFilter.map((user) => (
        <div className="card bg-light" style={{height: "330px", width: "300px"} }>
          <img className="card-img-top p-2" src={user.image} alt="" height={200} width={300}/>
          <div className="card-title p-2">
            <p>{user.title}</p>
          </div>
          <div className="card-body">
            <p>Price: {user.price}</p>
          </div>
        </div>        
      ))  :

      data.map((user) => (
        <div className="card bg-light" style={{height: "330px", width: "300px"} }>
          <img className="card-img-top p-2" src={user.image} alt="" height={200} width={300}/>
          <div className="card-title p-2">
            <p>{user.title}</p>
          </div>
          <div className="card-body">
            <p>Price: {user.price}</p>
          </div>
        </div>
      ))

    }
    </div>
    </>
  );
};

export default Product;
