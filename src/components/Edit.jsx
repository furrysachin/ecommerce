import React, { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useState,useContext } from 'react'
import { ProductContext } from '../utils/Context'
const Edit = () => {
        const [products,setproducts] = useContext(ProductContext)
        const navigate = useNavigate()
        const {id} = useParams()
        const [product, setproduct] = useState({
            title:'',
            image:'',
            price:'',
            description:'',
            category:'',
        })
        const changeHandler = (e) =>{
            // console.log(e.target.name,e.target.value)
            setproduct({...product,[e.target.name]:e.target.value})
        } 
        
        useEffect(() =>{
            setproduct(products.filter((p) => p.id == id)[0])
        },[id])
        
        const AddProductHandler =(e) =>{
          e.preventDefault();
          if(product.title.trim().length < 5 || product.image.trim().length <5 || product.category.trim().length <5 || product.price.trim().length <1 || product.description.trim().length <5){
            alert('Each and every input must have atleast 4 characters')
            return
          }
          const pi = products.findIndex((p) => p.id == id)
          const copyData = [...products]
          copyData[pi] = {...products[pi], ...product}
          setproducts(copyData)
         localStorage.setItem('products',JSON.stringify(copyData))
          navigate(-1)
        }

  return (
    <form onSubmit={AddProductHandler} className=' flex flex-col items-center  p-[5%] w-screen h-screen'>\
  <h1 className=' w-1/2  mb-3 text-3xl '>Edit Product</h1>
    <input type='url'
     placeholder='image link' 
     className='text-2xl bg-zinc-100 rounded p-3 w-1/2 mb-3'
       name='image'
     onChange={changeHandler}
     value={product && product.image}
     />
      <input type='text'
     placeholder='title' 
     className='text-2xl bg-zinc-100 rounded p-3 w-1/2 mb-3'
      name='title'
     onChange={changeHandler}
     value={product && product.title}
     />
     <div className='w-1/2 flex justify-between'>
     <input type='text'
     placeholder='category' 
     className='text-2xl bg-zinc-100 rounded p-3 w-[45%] mb-3'
     name='category'
     onChange={changeHandler}
     value={product && product.category}
     />
      <input type='number'
     placeholder='price' 
     className='text-2xl bg-zinc-100 rounded p-3 w-[45%] mb-3'
     name='price'
     onChange={changeHandler}
     value={product && product.price}
     />
     </div>
     <textarea placeholder='enter product description here...' name='description' onChange={changeHandler} value={product && product.description} className='text-2xl bg-zinc-100 h-[35%] rounded p-3 w-1/2 md-3'></textarea>
    <div className='w-1/2'>
    <button className='m-2 py-2 px-5 border rounded border-blue-200 text-blue-300'>Edit Product</button>
    </div>
  </form>
  )
}

export default Edit
