// model lena pdega
const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');
const  emailService = require('../services/email.service');

/**
 * - user resgister controller
 * - POST /api/auth/register
 */
async function userRegisterController (req,res) {
    
    const {email,name,password} = req.body;

    const isExists = await userModel.findOne({email : email});

    if(isExists) {
        return res.status(422).json({
            message : "user already exists with email",
            status : "failed"
        })
    }

    const user = await userModel.create({
         email, name,  password
    })
    // account create hojane ke baad user ko ek token dena pdththa h
    const token = jwt.sign({id : user._id},process.env.JWT_SECRET_KEY,{expiresIn : "3d"}); // 3d 3days m expire hoga
    // abb token ko hume cookie m set krna hoga 
    res.cookie("token",token);

    res.status(200).json({
        message : "User registered successfully",
        user: {
            _id : user._id,
            email : user.email,
            name : user.name
        }
    })

    await emailService.sendRegistrationEmail(user.email,user.name);
}

async function userLoginController(req,res) {
    const {email, password} = req.body;

    const user  = await userModel.findOne({email}).select("+password");

    if(!user)
    {
        return res.status(401).json({
           message:"email and password is INVALID"
        })
    }

    // AGR USER MIL JAATA H -> compare krege password ko
    const isValidPassword = await user.comparePassword(password);
    if(!isValidPassword)
    {
         return res.status(401).json({
           message:"email and password is INVALID"
        })
    }

    // valid user mil gya toh token generate krvayege
    const token =  jwt.sign({id : user._id},process.env.JWT_SECRET_KEY,{expiresIn : "3d"});

    res.cookie("token",token);

     res.status(201).json({
        message : "User registered successfully",
        user: {
            _id : user._id,
            email : user.email,
            name : user.name
        }
    })   
}

module.exports = {userRegisterController,userLoginController};