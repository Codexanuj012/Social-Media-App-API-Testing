import user from "../models/user.js";
import user from "../models/user.js";
import user from "../models/user.js";

export const createUser=async(req,res)=>{
    try{
        const{name,username,email,bio}=req.body;
        const user =await user.create({
            name,
            username,
            email,
            bio
        });
        res.status(200).json(user);

    }
    catch(error)
    {
        res.status(500).json({
            message:error.message,
        });

    }
    
};


// Get All User For NAme 
export const getUsers=async(req,res)=>{
    try{
        const users=await user.find();
        res.status(200).josn(user);

    }
    catch(error){
        res.status(500).json({
            message:error.message
        });

    }
};

//Get Single User

export const getUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json(user);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};