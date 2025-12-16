import React, { useState } from 'react'

const Info = () => {
    const [dis,setdis]=useState(false)
  return (
    <div>
       <div className='cre'>
      <div className='cform'>
      <div class="custom-file-input" style={{backgroundImage:"url('pro.png')",width:'100px',height:'100px'}}>
  <input disabled type="file"/>
</div>
<div>
    <input disabled type="text" name="" id="" className='search-box' style={{borderRadius:'4px'}} placeholder='Channel Name'/>
</div>
<div>
    {/* <input type="text" className='cdes' name="" id="" placeholder='Channel Describtion(50 words only) '/> */}
    <textarea disabled placeholder='Descripe your channel ,user should understand about the channel' name="" cols={43} rows={8} id=""></textarea>
</div>

<div style={{display:'flex',gap:'15px'}}><button className='button-31 '>Edit</button> <button className='action-button delete-button'>Delete</button></div>
      </div>
    </div>
    </div>
  )
}

export default Info
