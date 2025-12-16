const channelsModel = require('../channels/channels.model')
const msgModel = require('../msg/msg.model')
const AppError = require('../utils/custom.err')

const GetMsgFromDb=async(cid)=>{
try{
    const msgs=await msgModel.find({channel:cid})
    return msgs
}
catch(err){
    console.log('db',err);
    throw err
}
}

const PostMgsToDB=async(cid,f,text,user)=>{
    try{
        const ch=await channelsModel.findOne({_id:cid})

        if(ch.admin.toString() == user._id){
            const msgs=await msgModel.create({channel:cid,file:f,text:text})
            const channel=await channelsModel.findByIdAndUpdate(cid,{$push:{data:{cid:msgs._id}}},{new:true})
            return msgs
        }
        throw new AppError('Unotharized Access')

    }
    catch(err){
        console.log('db',err);
        
        throw err
    }
    
}

const DelMsgFromDB=async(cid,mid,user)=>{
    try{
        const ch=await channelsModel.findOne({_id:cid})
        if(ch.admin.toString() == user._id){
            const msgs=await msgModel.deleteOne({channel:cid,_id:mid})
            const channel=await channelsModel.findByIdAndUpdate(cid,{$pull:{data:{cid:cid}}},{new:true})
            return msgs
        }
       else{
        throw new AppError('Unotharized Access')
       }
    }
    catch(err){
        console.log('db',err);
        throw err
    }
}


// const mongoose = require('mongoose');
// const User = mongoose.model('User', new mongoose.Schema({ name: String, age: Number }));

// async function findAndUpdateUser(id, newData) {
//   try {
//     const updatedUser = await User.findByIdAndUpdate(id, newData, { new: true });
//     console.log('Updated User:', updatedUser);
//   } catch (error) {
//     console.error('Error updating user:', error);
//   }
// }

module.exports={GetMsgFromDb,PostMgsToDB,DelMsgFromDB}