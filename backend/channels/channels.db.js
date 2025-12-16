const channelsModel = require('../channels/channels.model')
const channelsmodel=require('../channels/channels.model')
const userModel = require('../user/user.model')
var mongoose = require('mongoose');
const AppError = require('../utils/custom.err');
const GetchannlesFromDb=async(uid)=>{
try{

const user=await userModel.findOne({_id:uid}).populate('channels')
const ch=user['channels']
const channels=[]

for (const element of ch) {
    const channel=await channelsmodel.findOne({_id:element.cid})
channels.push(channel)
}

if(channels.length==0){
    const chs=await channelsModel.find()
    return {chs:chs,k:false}
}
return  {chs:channels,k:true}
// }
 
}
 catch(err){
    throw err
}

}


const CreatechannleinDB=async(name,dis,img,uid)=>{
try{
    const channels=await channelsmodel.create({name:name,dis:dis,img:img,admin:uid})
    const ch=await userModel.findByIdAndUpdate(uid,{$push:{ownchannel:{cid:channels._id}}},{new:true})    
    return channels
}
catch(err){
    throw err
}
}

const DeleteChannelFromDB=async(cid,uid)=>{
    try{
        const c=await channelsmodel.findOne({_id:cid})
        if(c.admin!=uid){
            throw AppError('Unotharized Aceess')
        }
        const ch=await userModel.findByIdAndUpdate(uid,{$pull:{ownchannel:{cid:channels._id}}},{new:true})
        const channels=await channelsModel.findByIdAndDelete(cid)
        return channels
    }
    catch(err){
        throw err
    }
    }
const GetschannlesFromDb=async(user)=>{
    try{
        const chs=[]
       const uchannels=user.channels
       const channels=await channelsModel.find({},'_id')

   const uchannelsSet = (uchannels.map(channel => channel.cid.toString()));
   const channelsSet=channels.map(c=>c._id.toString())
const k=channelsSet.filter((id)=>{
if(!uchannelsSet.includes(id))
    return id
})

 for (let index = 0; index < k.length; index++) {
    
    const element = await channelsModel.findOne({_id:k[index],admin:{$ne:user._id}});
    if(element!=null)
    chs.push(element)
 }

    


return chs


    }
    catch(err){
        throw err
    }
    }
    const GetchannlesBySearch=async(keyword,user)=>{
        try{    
            const query = { $text: { $search: keyword } }; // Search for the keyword in the indexed fields
            const channels = await channelsModel.find();
            if(keyword.trim()==''){
                let m=await GetschannlesFromDb(user)
                return m
            }
 
            
            const k=channels.filter((channel)=>{
                if(channel.name.toLowerCase().search(keyword)!=-1 || channel.dis.toLowerCase().search(keyword)!=-1){
                    return channel
                }
            })
        
           
            return k
        }
        
                catch(err){
                    throw err
                }
            
        }
    const  GetschannelFromDb=async(uid,cid)=>{
        try{
            const channel=await channelsmodel.findOne({_id:cid})
            return channel
        }
        
                catch(err){
                    throw err
                }
            
        }
    const  GetOwnchannelFromDb=async(u)=>{
        try{
const user=await userModel.find({_id:u._id})
const userchs=user[0].ownchannel
console.log(userchs);
const chs=[]
for (const element of userchs) {
const channel=await channelsmodel.findOne({_id:element.cid})
chs.push(channel)
}
return chs
        }
        
                catch(err){
                    throw err
                }
            
        }
const ExitFromChannel=async(u,cid)=>{
    try{
        const user=await userModel.findByIdAndUpdate(u._id,{$pull:{channels:{cid:cid}}},{new:true})   
        const ch=await channelsModel. findByIdAndUpdate(cid,{$dec:{followers:-1}},{new:true})
        return ch
}
catch(err){
                throw err
            }
        
        }

module.exports={GetchannlesFromDb,GetchannlesBySearch,CreatechannleinDB,DeleteChannelFromDB,GetschannlesFromDb, GetschannelFromDb, GetOwnchannelFromDb,ExitFromChannel}