import axios from 'axios'
import '../styles/Search.css'
import React, { useEffect, useState } from 'react'
const Search = () => {
  const [data,setdata]=useState([])
    useEffect(()=>{
        async function fetchdata(){
        try{
          const dat=await axios.get('http://localhost:5000/channel/schannles',{headers:{Authorization:localStorage.getItem('ctoken')}})
          setdata(dat.data.data)      
        }
        catch(err){
          console.log(err);
          
        }
        }
        fetchdata()
          },[])
    async function handleJoin(cid) {
        try{
            const dat=await axios.post('http://localhost:5000/user/join',{cid:cid},{headers:{Authorization:localStorage.getItem('ctoken')}}
            )
            console.log(dat.data);
            
          }
          catch(err){
            console.log(err);
            
          }
    }
  async function handlesearch(v){
    
try{
  const res=await axios.post('http://localhost:5000/channel/search',{search:v},{headers:{Authorization:localStorage.getItem('ctoken')}})
setdata(res.data.data)
}
catch(err){
  console.log(err);
  
}
   } 


function handleser(e){

handlesearch(e.target.value)
}
  return (
    <div style={{backgroundColor:'',width:'100vb'}}>
         <div className="search-container" style={{backgroundColor:'',width:'100vb'}}>
          <input type="text" className='search-box' onChange={(e)=>handleser(e)} name="" id="" placeholder='Search for your fav channels.... '/>
          
      </div>
 {
     data.length>0?
     <div className="chs">
     {
         data.map((obj,index)=>{
    
return(<div className="ch" key={index}>
 <img src={`http://localhost:5000${obj.img}`}alt="" className='jimg' />
 <div className="jname">{obj.name}</div>
 <div className="jdes">{obj.dis}</div>
 <button className="join" onClick={()=>{handleJoin(obj._id)}}>Join</button>
</div>)
         })
     
     }


     
 </div>:<div className='no-ch'>No Channels Found</div>
 }
    </div>
  )
}

export default Search
