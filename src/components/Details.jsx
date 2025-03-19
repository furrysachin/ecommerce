import React, { useContext ,useEffect, useState } from 'react'
import {Link, useNavigate, useParams } from 'react-router-dom'
import Loading from './Loading'
import { ProductContext } from '../utils/Context'
const Details = () => {
 const navigate =  useNavigate()
 const [products,setproducts] = useContext(ProductContext)
 const [product, setproduct] = useState (null)
  const {id} = useParams();

  //  const getsingleproduct = async() =>{
  //   try{
  //     const {data} = await axios.get(`/products/${id}`);
  //     setproduct(data);
  //   }
  //   catch(error){
  //     console.log(error)
  //   }
  // }
  useEffect(() => {
    if(!product){
      setproduct(products.filter((p) => p.id == id)[0])
    }
  //   getsingleproduct()
 },[]);
 const ProductDeleteHandler = ()=>{
  const filteredProducts = products.filter((p) => p.id !== id)
  setproducts(filteredProducts)
  localStorage.setItem('products', JSON.stringify(filteredProducts))
  navigate('/')
 }
  return  product ? ( 
    <div className='flex  justify-between w-[70%] items-center h-full m-auto py-[10%] '>
    <img className=' object-contain h-[80%] w-[50%]' src={product.image} alt='' /> 
    <div className='content w-[40%]'>
        <h1 className='text-4xl'>{product.title}</h1>
        <h2 className='text-red-200'>${product.price}</h2>
        <h3 className='text-zinc-400'>{product.category}</h3>
        <p className='mb-[5%]'>{product.decription}</p>
        <Link to={`/edit/${product.id}`} className='mr-5 py-3 px-6 border rounded border-blue-200 text-blue-300'>Edit</Link>
        <button onClick={()=> ProductDeleteHandler(product.id)} className='py-3 px-6 border rounded border-red-200 text-red-500'>Delete</button>
    </div>
      
    </div>
  ):(
    <Loading/>
  )
  
  
}

export default Details
