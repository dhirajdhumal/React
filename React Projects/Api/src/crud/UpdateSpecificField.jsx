import React from 'react'
import { useForm } from 'react-hook-form';

const UpdateSpecificField = () => {
    const {register, handleSubmit} = useForm();

    function sendData(data){
        fetch(`http://localhost:3000/products/${data.id}`,
            {
                method: 'PATCH',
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
            Updation Id: <input type="text" {...register("id")} />
            Price: <input type="number" {...register("price")} />
            <input type="submit" />
        </form>
    </>
  )
}

export default UpdateSpecificField;