import { Link, useLocation } from 'react-router-dom';
import Nav from './Nav';
import { useContext, useEffect, useState } from 'react';
import {ProductContext} from '../utils/Context'
import Loading from './Loading';
import axios from '../utils/axios';
const Home = () => {
 const [products] = useContext(ProductContext)
 const {search} =useLocation()
 const category = decodeURIComponent (search.split('=')[1]);
 const [filteredProducts, setfilteredProducts] = useState(null)
 const getproductscategory = async () =>{
  try{
    const {data} = await axios.get(`/products/category/${category}`);
    setfilteredProducts(data);
  }catch (error) {
   console.log(error);
  }
  
}
useEffect(() =>{
  if (!filteredProducts || category == 'undefined') setfilteredProducts(products)
  if (category !='undefined' ){ //getproductscategory();
    setfilteredProducts(products.filter((p) => p.category == category))
}
},[category,products]);
  return  products ?(
    <>
    <Nav />
    <div className='h-full w-[85%] mr-3 ml-3  p-5 pt-[4%] flex flex-wrap overflow-x-hiden overflow-y-auto'>
    {filteredProducts && filteredProducts.map((p, i)=>(<Link kry={p.id} to={`/details/${p.id}`} className=' card p-5  shadow rounded w-[18%] h-[25vh] flex flex-col justify-center items-center'>
      <div className='hover:scale-110 md-3 w-full h-[80%] bg-contain bg-no-repeat bg-center' style={{backgroundImage:`url(${p.image})`,}}></div>
      <h1 className='hover:text-blue-300'>{p.title} </h1>
    </Link>))}
    
 </div>
 </>
  ):(
    <Loading />
  )
}

export default Home
