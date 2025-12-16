const Apperror=require('../utils/custom.err')
const { GetMsgFromDb,PostMgsToDB,DelMsgFromDB}=require('../msg/msg.db')
const msgService={
getMsg:async(cid)=>{
try{
    if(cid==''){
        throw new Apperror('The channel id is required')
    }
    const msg=await GetMsgFromDb(cid)
    return msg
}
catch(err){
    console.log(err,'msg serive');
    throw err
}
    }
    ,
    postMsg:async(cid,f,text,user)=>{
        try{
            if(cid==''){
                throw new Apperror('The channel id is required')
            }
            if(text==''){
                throw new Apperror('The msg is required')
            }
            
            const msg=await PostMgsToDB(cid,f,text,user)
            return msg
        }
        catch(err){
            console.log(err,'msg serive');
            
            throw err
        }
            }
,delMsg:async(cid,mid,user)=>{
    try{
        if(cid==''){
            throw new Apperror('The channel id is required')
        }
        if(mid==''){
            throw new Apperror('The msg id is required')
        }
        const msg=await DelMsgFromDB(cid,mid,user)
        return msg
    }
    catch(err){
        console.log(err,'msg serive');
        throw err
    }
        }

}
module.exports=msgService