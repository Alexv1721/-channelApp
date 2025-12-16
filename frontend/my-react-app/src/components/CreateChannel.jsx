import React, { useState ,useEffect } from 'react'
import '../styles/CreateChannel.css'
import {useNavigate} from 'react-router-dom'
import axios from 'axios'
const CreateChannel = () => {
const [data,setdata]=useState([])
const nav=useNavigate()
const[formdata,setformdata]=useState({name:'',dis:'',img:null})
const[err,seterr]=useState({nameerr:'',diserr:'',fileerr:''})
const[vis,setvis]=useState(false)
const[noch,setnoch]=useState(true)
useEffect(()=>{
  async function fetchdata(){
  try{
    const dat=await axios.get('http://localhost:5000/channel/ownchannles',{headers:{Authorization:localStorage.getItem('ctoken'),"Content-Type": "multipart/form-data"}})

if(dat.data.data.length>0){
setnoch(false)

setdata(dat.data.data)
}
else{
  setnoch(true)
}

  }
  catch(err){
    console.log(err);
  }
  }
  fetchdata()
    },[])
  function handlevis(){
    setvis(true)
  }
  function handlechat(id) {
nav(`/chat/${id}`)  
  }
function handlevalid(){
  let v=true
  if(formdata.name==''){
  seterr((prevErr) => ({ ...prevErr, nameerr: 'Name is required' }));
v=false
}
else{
  seterr((pre)=>({...pre,nameerr:''}))
}
if(formdata.dis==''){
seterr((prevErr) => ({ ...prevErr, diserr: 'Channel description is required' }));
v=false
  }
  else{
  seterr((pre)=>({...pre,diserr:''}))
}
if(formdata.img==''){
  seterr((prevErr) => ({ ...prevErr, fileerr: 'Channel profile photo is required' }));
  v=false
    }
    else{
    seterr((pre)=>({...pre,fileerr:''}))
  }
return v
}
async function handlecreate(e) {    
  e.preventDefault();
  try {
      if (handlevalid()) {
          const dataToSend = new FormData();
          dataToSend.append("name", formdata.name);
          dataToSend.append("dis", formdata.dis);
          dataToSend.append("img", formdata.img); 
          const res = await axios.post('http://localhost:5000/channel/create', dataToSend, {
              headers: {
                  Authorization: localStorage.getItem('ctoken'),
                  "Content-Type": "multipart/form-data", 
              },
          });
          console.log(res.data);
      }
  } catch (err) {
      console.log(err);
  }
}

  return (

    <div style={{backgroundColor:'',width:'100%'}}>
      {
        vis?  <form encType='multipart/form-data' onSubmit={(e)=>handlecreate(e)} className='cre' >
        <div className='cform'>
        <div className="custom-file-input" style={{backgroundImage:"url('pro.png')",width:'100px',height:'100px'}}>
    <input type="file"  onChange={(e)=>setformdata({...formdata,img:e.target.files[0]})}/>
    <div>{err.fileerr}</div>
  </div>
  <div>
      <input type="text" name="" id="" className='search-box' style={{borderRadius:'4px'}} placeholder='Channel Name' onChange={(e)=>setformdata({...formdata,name:e.target.value})}/>
    <div>{err.nameerr}</div>
  </div>
  <div>
      {/* <input type="text" className='cdes' name="" id="" placeholder='Channel Describtion(50 words only) '/> */}
      <textarea placeholder='Descripe your channel ,user should understand about the channel' name="" cols={43} rows={8} id=""  onChange={(e)=>setformdata({...formdata,dis:e.target.value})}></textarea>
  <div>{err.diserr}</div>
  </div>
  
  <button className='button-31 ' >Create</button>   <button className='button-31 '>Cancel</button>
        </div>
      </form>:

      <div>
        {
          noch?<div className='no-ch'>No channels Found. Create your channel </div>:
          <div className="cbody">
          {
            data.map((obj,index)=>{
      return(<div className="channel" key={index} onClick={()=>handlechat(obj._id)}>
      <img src={`http://localhost:5000${obj.img}`} className='clog' alt="" />
      <div className="hname">
      <div className="h"><h3>{obj.name}</h3> <p>12/01/2023</p></div>
      <div className="hmsg">Last msg</div>
      </div>
    </div>)
            })
          }
            
      
          </div>
        }
         
      </div>
     
      }
    <button className='add-ch-bn' onClick={()=>handlevis()}>+</button>
    </div>
  )
}

export default CreateChannel
