import { User } from "../models/user.model.js";

const registerUser = async(req, res) => {
    try{
        const { username, email, password} = req.body;
        if(!username || !email || !password){
            return res.status(400).json({message: "All fields are important"})
        }

        const existing = await User.findOne({email: email});
        if(existing){
            return res.status(400).json({message: "email already exists"});
        }

        const user = await User.create({
            username,
            email: email.toLowerCase(),
            password,
            loggedIn: false
        })

        res.status(201).json({
            message: "User registered succesfuly",
            user: {id: user._id, email: user.email, username: user.username}
        });


    } catch (error) {
        res.status(500).json({message: "Internal server error", error: error.message})
    }
}

const loginUser = async(req,res) => {
    try{
        const {email, password} = req.body;
        const user = await User.findOne({
            email: email.toLowerCase()
        })

        if(!user) return res.status(404).json({
            message: "user not found"
        })

        const isMatch = await user.comparePassword(password);
        if(!isMatch) return res.status(400).json({
            message: "password did'nt match"
        })

        res.status(200).json({
            message: "user logged in",
            user: {
                id: user._id,
                email: user.email,
                username: user.username
            }
        })
 
    } catch(error) {
        res.status(500).json({
            message: "Internal server error"
        })
    }
}

const logoutUser = async (req,res) => {
    try{
        const {email} = req.body;
        const user = await User.findOne({
            email
        })
        if(!user) return res.status(400).json({message: "user does not exist"})
        
            res.status(200).json({
                message: "logout successful"
            })

    }catch(error){
        res.status(500).json({
            message: "internal server error"
        })
    }
}

export {
    registerUser,
    loginUser,
    logoutUser
}