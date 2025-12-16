const mongoose=require('mongoose')
const msgSchema=mongoose.Schema(
    {
        // doa:{type:Date},
        text:{type:String}
        ,file:{type:String},
        channel:{type:mongoose.Schema.ObjectId,require:true,ref:'Channel'}
    }
)

module.exports=mongoose.model('Msg',msgSchema)