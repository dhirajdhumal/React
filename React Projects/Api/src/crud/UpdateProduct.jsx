import React from 'react'
import { useForm } from 'react-hook-form';

const UpdateProducts = () => {
    const {register, handleSubmit} = useForm();

    function sendData(data){
        fetch(`http://localhost:3000/products/${data.id}`,
            {
                method: 'PUT',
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
            Updation Id: <input type="number" {...register("id")} />
            Name: <input type="text" {...register("name")} />
            Price: <input type="number" {...register("price")} />
            Category: <input type="text" {...register("category")} />
            <input type="submit" />
        </form>
    </>
  )
}

export default UpdateProducts;