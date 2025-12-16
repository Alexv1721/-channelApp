const Apperror=require('../utils/custom.err')
const multer = require("multer");
const { GetchannlesFromDb,GetchannlesBySearch,CreatechannleinDB,GetschannlesFromDb, GetschannelFromDb, GetOwnchannelFromDb,ExitFromChannel}=require('../channels/channels.db')
const channelsService={
getchannles:async(user)=>{
try{
    const channels=await GetchannlesFromDb(user)
    return channels
}
catch(err){
    console.log(err,'channel serive');
    throw err
}
    }
    ,
    searchChannels:async(keyword,user)=>{
        try{
            const channels=await GetchannlesBySearch(keyword,user)
            return channels
        }
        catch(err){
            console.log(err,'channel serive');
            
            throw err
        }
            }
,createChannle:async(name,dis,img,uid)=>{
    try{
        if(name==''){
            throw new Apperror('Channel Name is required')
        }
        if(dis==''){
            throw new Apperror('Channel discription is required')
        }
//         const storage=multer.diskStorage({
//             destination:(req,file,cb)=>{
//                 cb(null,'/uploads')
//             },
//             filename:(req,file,cb)=>{
//    cb(null,file.originalname+'-'+Date.now())
//             }
//         })
//     const up=multer({storage:storage})
        const channels=await CreatechannleinDB(name,dis,img,uid)
        return channels
    }
    catch(err){
        console.log(err,'channel serive');
        
        throw err
    } 
        }
,   delchannel:async(cid,uid)=>{
    try{
        if(cid==''){
            throw new Apperror('Channel id is required')
        }
        const channel=await DeleteChannelFromDB(cid,uid)
        return channel
    }
    catch(err){
        console.log(err,'channel serive');
        
        throw err
    }
        },
        getschannles:async(user)=>{
            try{
                const channels=await GetschannlesFromDb(user)
                return channels
            }
            catch(err){
                console.log(err,'channel serive');
                throw err
            }
                }
                ,getchannel:async(uid,cid)=>{
                    try{
                        const channels=await GetschannelFromDb(uid,cid)
                        return channels
                    }
                    catch(err){
                        console.log(err,'channel serive');
                        throw err
                    }
                        }
        ,getownchannels:async(user)=>{
            try{
                const channels=await GetOwnchannelFromDb(user)
                return channels
            }
            catch(err){
                console.log(err,'channel serive');
                throw err
            }
                }
        ,exitFromch:async(user,cid)=>{
            try{
                const channel=await ExitFromChannel(user,cid)
                return channel
            }
            catch(err){
                console.log(err,'channel serive');
                throw err
            }
                }
}

module.exports=channelsService