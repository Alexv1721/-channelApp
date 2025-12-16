const express=require('express')
const app=express()
const test=require('./msg/test')

const jwt = require('jsonwebtoken');
const cors=require('cors')
const userRoutes=require('./user/user.route')
const channelroute=require('./channels/channels.route')
const globalError = require('./utils/Globalerror')
const msgroute=require('./msg/msg.route')
const mongoose=require('mongoose')
const suserverfier=require('./middleware/sverifyUser')
const http=require('http')
const server=http.createServer(app)
const path=require('path')
const {Server}=require('socket.io')
const msgModel = require('./msg/msg.model')
const { GetMsgFromDb } = require('./msg/msg.db')
const  userModel=require('./user/user.model')
const secretkey = 'abcd';
const soketIo=new Server(server,{cors:{
  origin:'http://localhost:5173',
  methods:["GET","POST"],
  credentials:true
}})

soketIo.use(
  async function(socket, next){
    const token=socket.handshake.auth.token
    if (!token) {
 return    next(new Error('No Token Provided'))
    }
    try {

      const tk = jwt.verify(token, process.env.SECRET_KEY || secretkey);
     
     
      const user = await userModel.findOne({ email: tk.email });
      if (!user) {
        console.log(user);
        
     return   next(new Error('Unotharized access'))
      }
      next()
    } catch (err) {
      console.log(err);
      
      return   next(new Error('Unotharized access'))
    }
  
}
);




soketIo.on("connection", (socket) => {
var arr=[]

socket.on('cid',async(data)=>{

const d=await GetMsgFromDb(data)
d.forEach(element => {
  arr.push(element)
});
socket.emit("chs", arr);
  })
  socket.on("disconnect", () => {
    console.log("A client disconnected");
  });

  
socket.on('postmsg',async(data)=>{

  const d=await GetMsgFromDb(data)
  d.forEach(element => {
    arr.push(element)
  });
  socket.emit("msgs", arr);
    })
    socket.on("disconnect", () => {
      console.log("A client disconnected");
    });


});

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
//valar
// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImFsYXJAZ21haWwuY29tIiwiaWF0IjoxNzM2OTQwNTIyfQ.sLNKrcGsi-TTIsSV8FAy_kxN34EE-nEn19wbsXQ6OK4

//alex
//eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImFsZXhAZ21haWwuY29tIiwiaWF0IjoxNzM2OTQwNTU3fQ.2f8Fj1h855l8wyJbJP87S0NtS-fGMDCMsd-DU45vsDE
mongoose.connect('mongodb://0.0.0.0:27017/channels')
app.use("/user", userRoutes);
app.use('/channel',channelroute)
app.use('/msg',msgroute)

//handle 404
app.all('*',(req,res,next)=>
    {
      res.status(404).send('Invalid Request')
      next()
    })

    app.use(globalError)
server.listen(process.env.PORT||5000,()=>{
  console.log('Server running on port 5000');
  
})
