const express=require('express')
const verifyUser=require('../middleware/verifyuser')
const Router=express.Router()
const up=require('../middleware/imageUpload')
const {getmsg,postmsg,delmsg  }=require('../msg/msg.controler')
Router.post('/messages',verifyUser,getmsg)
Router.post('/msg',verifyUser,up.single('img'),postmsg )
Router.delete('/delmsg',verifyUser,delmsg)
module.exports=Router