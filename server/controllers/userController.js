import User from "../models/user";
import { createJWT } from "../utils/index.js";

export const registerUser = async (req, res)=> {
    try {
        const {name, email, password, isAdmin} = req.body;

        const userExists = await User.findOne({email});

        if(userExists){
            return res.status(400).json({
                status: false,
                message: "User already exists"
            });
        }

        const user = await User.create({
            name, email, password, isAdmin
        });

        if(user) {
            isAdmin ? createJWT(res, user._id) : null;

            user.password = undefined;

            res.status(201).json(user);
        } else {
            return res.status(400).json({ status: false, message: "Invalid user data"});
        }
    } catch (error) {
        console.log(error);
        return res.status(400).json({ status: false, message: error.message });
    }
};

export const loginUser = async (req, res) => {
    try {
        
    } catch (error) {
        console.log(error);
        return res.status(400).json({ status: false, message: error.message });
    }
};