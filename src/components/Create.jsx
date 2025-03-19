import React,{useContext, useState} from 'react'
import { ProductContext } from '../utils/Context'
import { nanoid } from 'nanoid'
import {  useNavigate } from 'react-router-dom'

const Create = () => { 
  const navigate = useNavigate()
  const [products,setproducts] = useContext(ProductContext)
  const [title, settitle] = useState('')
  const [image, setimage] = useState('')
  const [category, setcategory] = useState('')
  const [price, setprice] = useState('')
  const [description, setdescription] = useState('')
  const AddProductHandler =(e) =>{
    e.preventDefault();
    if(title.trim().length < 5 || image.trim().length <5 || category.trim().length <5 || price.trim().length <1 || description.trim().length <5){
      alert('Each and every input must have atleast 4 characters')
      return
    }
    const product = {
      id:nanoid(),
      title,
      image,
      category,
      price,
      description
    }
    setproducts([...products,product])
    localStorage.setItem('products',JSON.stringify([...products,product]))
  
    navigate('/')
  }

  return ( <form onSubmit={AddProductHandler} className=' flex flex-col items-center  p-[5%] w-screen h-screen'>\
  <h1 className=' w-1/2  mb-3 text-3xl '>Add New Product</h1>
    <input type='url'
     placeholder='image link' 
     className='text-2xl bg-zinc-100 rounded p-3 w-1/2 mb-3'
     onChange={(e) => setimage(e.target.value)}
     />
      <input type='text'
     placeholder='title' 
     className='text-2xl bg-zinc-100 rounded p-3 w-1/2 mb-3'
     onChange={(e) => settitle(e.target.value)}
     />
     <div className='w-1/2 flex justify-between'>
     <input type='text'
     placeholder='category' 
     className='text-2xl bg-zinc-100 rounded p-3 w-[45%] mb-3'
     onChange={(e) => setcategory(e.target.value)}
     />
      <input type='number'
     placeholder='price' 
     className='text-2xl bg-zinc-100 rounded p-3 w-[45%] mb-3'
     onChange={(e) => setprice(e.target.value)}
     />
     </div>
     <textarea placeholder='enter product description here...' onChange={(e) => setdescription(e.target.value)} value={description} className='text-2xl bg-zinc-100 h-[35%] rounded p-3 w-1/2 md-3'></textarea>
    <div className='w-1/2'>
    <button className=' m-2 py-2 px-5 border rounded border-blue-200 text-blue-300'>Add New Product</button>
    </div>
  </form>
 )}
export default Create

