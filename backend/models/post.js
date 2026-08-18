import mongoose from "mongoose";
const postSchema=new mongoose.Schema(
    {
        content:{
            type:String,
            requried:true
        },
        author:{
            type: mongoose.Schema.Types.ObjectId,
            ref:"User",
            requried:true

        },
        likes:[{
            type: mongoose.Schema.Types.ObjectId,
            ref:"user"
           
        }]
    },
    {
        timestamps:true
    }
);
const Post=mongoose.model("Post",postSchema);
export default post;