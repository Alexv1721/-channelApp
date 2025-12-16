const asyncErrorHandler=require('../utils/asyncErrorhandler')
const channelsService=require('../channels/channels.service')
const getAllchannels=asyncErrorHandler(
    async(req,res)=>{
        const resp=await channelsService.getchannles(req.user._id)
        return res.status(200).json({data:resp})
    }
)

const getAllschannels=asyncErrorHandler(
    async(req,res)=>{
        const resp=await channelsService.getschannles(req.user)
        return res.status(200).json({data:resp})
    }
)


const searchChannels=asyncErrorHandler(
    async(req,res)=>{
        const resp=await channelsService.searchChannels(req.body.search,req.user)
        return res.status(200).json({data:resp})
    }
)


const createChannel=asyncErrorHandler(
    async(req,res)=>{
const { name ,dis} = req.body;
// console.log(req.file);


const photo = req.file ? `/uploads/${req.file.filename}` : null;

if (!photo ) {
    return res.status(400).json({ err: "channel profile photo is required." });
  }
        const resp=await channelsService.createChannle(name,dis,photo,req.user._id)
        return res.status(200).json({data:resp})
    }
)


const delch=asyncErrorHandler(async(req,res)=>{

    const channel= await userService.delchannel(req.body.cid,req.user._id)
    return res.status(200).json({data:channel})
    })
const getAllchannel=asyncErrorHandler(
    async(req,res)=>{
      
        const resp=await channelsService.getchannel(req.user._id,req.body.cid)
        return res.status(200).json({data:resp})
    }
)

const getAllOwnchannels=asyncErrorHandler(
    async(req,res)=>{
      
        const resp=await channelsService.getownchannels(req.user)
        return res.status(200).json({data:resp})
    }
)

const exitch=asyncErrorHandler(
    async(req,res)=>{
      
        const resp=await channelsService.exitFromch(req.user,req.body.cid)
        return res.status(200).json({data:resp})
    }
)
module.exports={getAllchannels,searchChannels ,createChannel,delch,getAllschannels,getAllchannel,getAllOwnchannels,exitch}