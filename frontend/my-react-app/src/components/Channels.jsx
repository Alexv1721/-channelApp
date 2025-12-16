import React, { useEffect, useState } from 'react'
import '../styles/Channels.css'
import {useNavigate} from 'react-router-dom'
import axios from 'axios'
const Channels = () => {
  const [data,setdata]=useState([])
const nav=useNavigate()
  useEffect(()=>{
async function fetchdata(){
try{
  const dat=await axios.get('http://localhost:5000/channel/channles',{headers:{Authorization:localStorage.getItem('ctoken')}})
console.log();

if(!dat.data.data.k)
{
nav('/search')
}
 else{
  setdata(dat.data.data.chs)
  console.log(dat.data);
  
 }
}
catch(err){
  console.log(err);
  
}
}
fetchdata()
  },[])
function handlechat(cid) {
    nav(`/chat/${cid}`)
  }
  return (
    <div style={{backgroundColor:'',width:'100%'}}>
        <div className="search-container"><input type="text" className='search-box ' name="" id="" placeholder='Search for channels and chats...'/></div>
       
        <div  className='channels'>
          {
            data.map((obj,index)=>{
              return(
              
              <div className="channel" key={index} onClick={()=>handlechat(obj._id)}>
                <img src={`http://localhost:5000${obj.img}`} className='clog' alt="" />
                <div className="hname">
                <div className="h"><h3>{obj.name}</h3> <p>12/01/2023</p></div>
                <div className="hmsg">Last msg</div>
                </div>
              </div>)
            })
          }
        

  
  
        </div>
  
    </div>
  )
}

export default Channels
