
const User=require('./user.model');
const channelsModel=require('../channels/channels.model');
const AppError = require('../utils/custom.err');
// Find user by email
const findUserByEmail = async (email) => {
        const user = await User.findOne({email:email});
        return user;
};

const createNewUser = async (username, email, password,role='normal') => {
    try {
        const u={
            username:username,
            email:email,
            password:password,
            role:role
        }
        const user = await User.create(u)
        return user;
    } catch (error) {
        throw new Error('User creation failed');
    }
};

const JoinChannel=async(cid,uid)=>{
try{
    const userJCh=await User.findOne({_id:uid})
    const chs=userJCh.channels
    chs.forEach(element => {
        if(element==cid){
throw new AppError('User Already joined in the channel')
        }
    });
    const channel=await User.findByIdAndUpdate(uid,{$push:{channels:{cid:cid}}},{new:true}) 
    console.log(channel);
    
    const ch = await channelsModel.findByIdAndUpdate(
        cid,
        { $inc: { followers: 1 } }, 
        { new: true }
      );
console.log('ch',ch);

      
     
return channel

}
catch(err){
console.log(err);

    throw err
}

}
module.exports={findUserByEmail,createNewUser ,JoinChannel}