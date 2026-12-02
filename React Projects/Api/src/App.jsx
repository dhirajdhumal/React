import React from 'react'
import GetAllProducts from './crud/GetAllProducts'
import PostProducts from './crud/PostProducts'
import UpdateProducts from './crud/UpdateProduct'
import UpdateSpecificField from './crud/UpdateSpecificField'
import DeleteProduct from './crud/DeleteProduct'

const App = () => {
  return (
    <>
      <GetAllProducts />
      <PostProducts />
      <hr />
      <UpdateProducts />
      <hr />
      <UpdateSpecificField />
      <hr />
      <DeleteProduct />
    
    </>
  )
}

export default App
