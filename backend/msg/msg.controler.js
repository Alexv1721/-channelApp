const asyncErrorHandler=require('../utils/asyncErrorhandler')
const msgService=require('../msg/msg.service')
const getmsg=asyncErrorHandler(
    async(req,res)=>{
        const resp=await msgService.getMsg(req.body.cid)
        return res.status(200).json({data:resp})
    }
)

const postmsg=asyncErrorHandler(
    async(req,res)=>{
        const f=req.file?`/uploads/${req.file.filename}`:null

        const resp=await msgService.postMsg(req.body.cid,f,req.body.text,req.user)
        return res.status(200).json({data:resp})
    }
)

const delmsg=asyncErrorHandler(
    async(req,res)=>{
        const resp=await msgService.delMsg(req.body.cid,req.body.mid,req.user)
        return res.status(200).json({data:resp})
    }
)



module.exports={getmsg,postmsg,delmsg}