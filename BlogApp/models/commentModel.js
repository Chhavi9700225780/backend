// Import Mongoose 
const mongoose = require('mongoose')


// Route Handler 
const commentSchema = new mongoose.Schema({
    post:{
        type:mongoose.Schema.Types.ObjectId,
        ref : "Post" //reference to the post model // Kis post par kiya hai
    },
    user: {
        type:String,
        required:true, // kisne kya hai
    },    
    body: {
        type:String, // kya comment kya hai
        required:true,
    }    
})


// Export 
module.exports = mongoose.model("Comment",commentSchema)