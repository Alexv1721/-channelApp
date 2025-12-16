import React, { useEffect, useState } from 'react'
import '../styles/chat.css'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import {io} from 'socket.io-client'
const Chat = () => {
  const[isadmin,setisadmin]=useState(false)
  const[fd,setfd]=useState({text:'',img:''})
  const nav=useNavigate()
  const {cid}=useParams()  
  const [data,setdata]=useState([])
  const [ch,setch]=useState({name:'',count:0,img:''})
useEffect(()=>{
async function fetchchat() {
try{
  const socket=io('http://localhost:5000/',{
    auth:{
      token:localStorage.getItem('ctoken')
    }
  })

  socket.on('connect', () => {
  console.log('Connected to the server');
  });
  socket.on("connect_error", (err) => {
    console.error("Connection error:", err.message);
  });
  
  socket.emit('cid',cid)
  socket.on('chs',(d)=>{
setdata(d)
  })
  
  const r=await axios.post('http://localhost:5000/channel/channel',{cid:cid},{headers:{Authorization:localStorage.getItem('ctoken')}})

setch({name:r.data.data.name,count:129,img:r.data.data.img})

const u=await axios.get('http://localhost:5000/user/user',{headers:{Authorization:localStorage.getItem('ctoken')}})
console.log(u.data);

console.log(r.data.data.admin,u.data.data._id);

  if(r.data.data.admin==u.data.data._id){
 setisadmin(true) 
  }
  else{
    setisadmin(false)
  }
  
}
catch(err){
  console.log(err);
  
}
}
fetchchat()
},[])

async function handlePost(){
  console.log(fd);
  
  const dataToSend = new FormData();
           dataToSend.append('cid',cid)
          dataToSend.append("text", fd.text);
          dataToSend.append("img", fd.img); 
        console.log(dataToSend);
  try{
    const r=await axios.post('http://localhost:5000/msg/msg',dataToSend,{headers:{Authorization:localStorage.getItem('ctoken')}})
  
    const socket=io('http://localhost:5000/',{
      auth:{
        token:localStorage.getItem('ctoken')
      }
    })
  
    socket.on('connect', () => {
    console.log('Connected to the server');
    });
    socket.on("connect_error", (err) => {
      console.error("Connection error:", err.message);
    });
 
socket.emit('postmsg',cid)
socket.on('msgs',(d)=>{
console.log(d);
setdata(d)
})
  }
  catch(err){
console.log(err);

  }
// socket.emit('postmsg',dataToSend) 
}

  return (
    <div>
       <div className="chead">
        <div className="cback"><img className='cback-bn' src="/back.jpg" alt="" /></div>
        <div className="cpic"><img src={`http://localhost:5000${ch.img}`} alt="" className="clog" /></div>
        <div className="ccname" onClick={()=>nav(`/info/${cid}`)}>
        <div className="c"><h3>{ch.name}</h3></div>
        <div className="conline">100 online</div>
        </div>
      </div>
    <div className="cbody">
    {
      data.map((obj,index)=>{
return(<div className="cchat">
  <img src={`http://localhost:5000${obj.file}`} className='cchatimg' alt="" />
  <p className="ctext"> {obj.text}</p>
</div>)
      })
    }
      

    </div>


{
  isadmin?    <div className="cfooter">
  <div className='se'>
   <input type="text" className='search-box' style={{borderRadius:'4px',backgroundColor:'lightblue'}} onChange={(e)=>setfd({...fd,text:e.target.value})}/> 
  
  <div class="custom-file-input">
   <input type="file" onChange={(e)=>setfd({...fd,img:e.target.files[0]})}/>
 </div>
 <button className='sendbn' onClick={()=>handlePost()}> <img src="/send.webp" className='sendbn' alt="" /></button>

  </div>
 
 
     </div>:    <div className="cfooter">
      <div>  You Cant Message in this channel</div>
    </div>
}

    </div>
  )
}

export default Chat
