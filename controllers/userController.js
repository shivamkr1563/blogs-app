const User = require("../models/users.models");

exports.registerUser = async (req,res) => {
    try {
        const {name,email,password} = req.body;

        const user = await User.create({
            name,
            email,
            password
        });
        res.status(201).json({
            message:"User created Successfully"
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message:"Something went wrong..",
            error: error.message
        });
    }
};

exports.loginUser = async (req,res) => {
    try {
        const {email,password} = req.body;

        const user = await User.findOne({email,password});

        if(!user) {
            return res.status(400).json({
                message:"Invalid email  or password.."
            });
        }
        res.json({
            message:"Login Successful"
        })
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message:"Something  went wrong",
            error: error.message
        });
    }
};