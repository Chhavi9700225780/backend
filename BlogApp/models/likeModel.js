// Import Mongoose 
const mongoose = require('mongoose')


// Route Handler 
const likeSchema = new mongoose.Schema({
    post:{
        type:mongoose.Schema.Types.ObjectId,
        ref : "Post" //reference to the post model //kis post par like kiya hai
    },
    user: {
        type:String,
        required:true, // kis user ne like kya hai
    },    
})


// Export 
module.exports = mongoose.model("Like",likeSchema)