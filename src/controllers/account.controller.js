const accountModel = require('../models/account.model');
 
// humne account create krne se phele woh user verify krliya using. -> middleware
// abb finally account create ho skta h

async function createAccountController(req,res) {
    const user = req.user;

   const account = await accountModel.create({
        user : user.id
    })

    res.status(201).json({
        message : "Account is created",
        account
    })
}

module.exports = {createAccountController}