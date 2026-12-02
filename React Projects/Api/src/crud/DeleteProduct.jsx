import React from 'react'
import { useForm } from 'react-hook-form';

const DeleteProduct = () => {
    const {register, handleSubmit} = useForm();

    function sendData(data){
        fetch(`http://localhost:3000/products/${data.id}`,
            {
                method: 'DELETE'
            }
        )
    }
  return (
    <>
        <form onSubmit={handleSubmit(sendData)}>
            Deletion Id: <input type="text" {...register("id")} />
            <input type="submit" />
        </form>
    </>
  )
}

export default DeleteProduct;