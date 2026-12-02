import React from 'react'
import { useForm } from 'react-hook-form';

const PostProducts = () => {
    const {register, handleSubmit} = useForm();

    function sendData(data){
        fetch('http://localhost:3000/products',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            }
        )
    }
  return (
    <>
        <form onSubmit={handleSubmit(sendData)}>
            Id: <input type="number" {...register("id")} />
            Name: <input type="text" {...register("name")} />
            Price: <input type="number" {...register("price")} />
            Category: <input type="text" {...register("category")} />
            <input type="submit" />
        </form>
    </>
  )
}

export default PostProducts;