const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');

// hum token dekhege -> cookies m bhi ho skta h or header m bhi
async function authMiddleware(req,res,next) {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

    if(!token)
    {
        return res.status(401).json({
            message : "Unauthorised access, token is missing!"
        })
    }
    
    // token h isko verify krege
    try{

        const decoded = jwt.verify(token,process.env.JWT_SECRET_KEY); // token jbb bnaya tbb id bheji thi, recieve bhi id he hogi
        const user = await userModel.findById(decoded.id);

        if(!user)
        {
            return res.status(401).json({
                message : "User no longer exists"
            })
        }
        
        req.user = user; // humne jo user request kiya hoga -> account m -> uski id store hojayegi
        return next();

    }catch(err){
        return res.status(401).json({
            message : "Unauthorised access, token is invalid!"
        })
    }
}

module.exports = { authMiddleware }