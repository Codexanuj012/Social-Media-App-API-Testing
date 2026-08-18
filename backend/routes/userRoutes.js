import express from "express";

import{
    createUser,
    getUsers,
    getUser
} from "../controllers/userController.js";


const route=express.Router();

route.post("/",createUser);// post method se Data Ko post Kiya 

route.get("/",getUsers); // Get Method se data ko get kiya 

route.get("/:id",getUser);// get method se data ko get ki with id data 
export default route;