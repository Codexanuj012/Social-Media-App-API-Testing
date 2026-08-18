import post from "../models/post.js";

export const createPost= async(req,res)=>{
    try{
        const { content ,author}=req.body;
        const post=await post.create({
            content,
            author
        });
        res.status(201).json(post);

    }
    catch(error)
    {
        req.status(500).json({
            message:error.message
        });

    }
};


//get all user data 

export const getpost=async(req,res)=>{
    try{
        const posts=await Post.find()
        .populate("author","name username")
        .sort({createdAt: -1});
        res.status(200).json(posts);

    }
    catch(error){

        res.status(500).json(
            {message:error.message}
        );
    }
};