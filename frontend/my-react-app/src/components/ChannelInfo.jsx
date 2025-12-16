import axios from 'axios'

import React, { useEffect, useState } from 'react'
import "../styles/ChannelInfo.css";
import { data, useNavigate, useParams } from 'react-router-dom'
const ChannelInfo = () => {
    const [ch,setch]=useState({name:'',count:0,img:'',dis:'',followers
:''   })
const[isadmin,setisadmin]=useState(false)
const {cid}=useParams()
useEffect(()=>{
  async function fetchchat(params) {
  try{
  const r=await axios.post('http://localhost:5000/channel/channel',{cid:cid},{headers:{Authorization:localStorage.getItem('ctoken')}})
  setch({name:r.data.data.name,count:129,img:r.data.data.img,dis:r.data.data.dis,followers
:r.data.data.followers
})

const u=await axios.get('http://localhost:5000/user/user',{headers:{Authorization:localStorage.getItem('ctoken')}})
  if(u.data.data._id==r.data.data.admin){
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


//   data
// : 
// admin
// : 
// "67879ab2ab7ac19100a0ff19"
// data
// : 
// (5) [{…}, {…}, {…}, {…}, {…}]
// dis
// : 
// "alex game play"
// followers
// : 
// 1
// img
// : 
// "/uploads/1736940966286-c5221d1d4ce88704b08ca4fe34e1592a.jpg"
// name
// : 
// "alex official"
// __v
// : 
// 0
// _id
// : 
// "67879da6a9102ba5f707cc5c"
  const channelData = {
    logoUrl: "https://via.placeholder.com/60", // Replace with actual logo URL
    name: "WhatsApp",
    followers: 212951829,
    description:
      "WhatsApp’s official channel. Follow for our latest feature launches, updates, exclusive drops, and more.",
    createdAt: "2023-07-07T21:51:00Z",
  };
async function handleExit(){
try{
const r=await axios.post('http://localhost:5000/channel/exit',cid,{headers:{Authorization:localStorage.getItem('ctoken')}})
console.log(r.data.data);
}
catch(err){

}
}
  return (
    <div className="channel-info-container" >
      <div className="channel-details" >
        <div className="channel-logo-container">
          <img
            src={`http://localhost:5000${ch.img}`}
            alt={`${ch.name} Logo`}
            className="channel-logo"
          />
        </div>
        <div className="channel-meta">
          <h2 className="channel-name">{ch.name}</h2>
          <p className="">
            Channel {ch.followers
            } followers
          </p>
        </div>
      </div>
      <div className="channel-actions">
     {isadmin?<></>:<button className="channel-action-button follow-btn">Follow</button>}   
        <button className="channel-action-button forward-btn">Forward</button>
        <button className="channel-action-button copy-link-btn">Copy link</button>
      </div>
      <div className="channel-description">
        <p>{ch.dis}</p>
        <a href="#" className="read-more">
          Read more
        </a>
      </div>
      <div className="channel-creation-info">
        <p>
          <strong>Created:</strong>{" "}
          {new Date(channelData.createdAt).toLocaleDateString()} at{" "}
          {new Date(channelData.createdAt).toLocaleTimeString()}
        </p>
      </div>
      <div className="channel-privacy">
        <div>
          <strong>Public channel</strong>
          <p>Anyone can find this channel and see what's been shared.</p>
        </div>
        <div>
          <strong>Profile privacy</strong>
          <p>
            This channel has added privacy for your profile and phone number.
          </p>
        </div>
      </div>
      <div className="report-channel">
      {isadmin?<button className="report-button">Delete Channel</button>:<button className="report-button" onClick={()=>handleExit()}>Exit channel</button>}
      
      </div>
    </div>
  );
};

export default ChannelInfo;
