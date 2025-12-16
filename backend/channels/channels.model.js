const mongoose=require('mongoose')
const channelSSchema=mongoose.Schema(
    {
        name:{type:String,require:true}
        ,dis:{type:String},
        img:{type:String},
        admin:{type:mongoose.Schema.ObjectId,require:true,ref:'User'}
        ,followers:{type:Number,default:0},
        data:[{cid:{type:mongoose.Schema.ObjectId,require:true,ref:'Msg'}}]
        
    }
)
channelSSchema.index({ name: 'text', dis: 'text' });
module.exports=mongoose.model('Channel',channelSSchema)