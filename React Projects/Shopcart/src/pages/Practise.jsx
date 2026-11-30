import React, { useEffect, useState } from "react";

const Practise = () => {
  const [data, setData] = useState([]);
  const [category, setCategory] = useState("");

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${category}`)
      .then((response) => response.json())
      .then((data) => setData(data));
  },[category]);

//   let categoryFilter = data.filter((product)=>product.category === search);

  return (
    <>
    {/* Search: <input type="text" value={category} onChange={(e)=>setCategory(e.target.value)}/> */}
    <select value={category} onChange={(e)=>setCategory(e.target.value)}>
      <option value="category/men's clothing">Mens</option>
      <option value="category/women's clothing">Womens</option>
      <option value="category/jewelery">Jewelery</option>
      <option value="category/electronics">Electronics</option>
    </select>
    <div style={{display: "flex", justifyContent: "space-around", alignItems: "center", flexWrap: "wrap", gap:"20px"}}>
      
    {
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

export default Practise;
