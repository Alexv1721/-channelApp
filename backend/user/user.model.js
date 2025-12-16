const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: { type: String },
    email: { type: String, required: true },
    password: { type: String, required: true },
    channels: [{cid:{ type: mongoose.Schema.Types.ObjectId, ref: 'Channel' }}],
    ownchannel: [{cid:{type: mongoose.Schema.Types.ObjectId, ref: 'Channel'}} ] 
});

module.exports = mongoose.model('User', userSchema);
