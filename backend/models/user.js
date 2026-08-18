import mongoose from "mongoose";
const userSchema=new mongoose.Schema(
    {
        
            name:{
                type:String,
                requried:true
            },

            username:{
                type:String,
                requried:true
            },
            email:{
                type:String,
                requied:true,
                unique:true

            },
            bio: {
            type: String,
            default: ""
        },

        followers:
        [{
            type:mongoose.Schema.type.objectId,
            ref:"user"
        }],   
        following:[{
            type:mongoose.Schema.type.objectId,
            ref:"user"
        }] ,
    },
    {
        timestamps: true
    }
);
const user=mongoose.model("user",userSchema)
export default user;