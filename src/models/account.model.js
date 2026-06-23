const mongoose = require('mongoose');

const accountSchema = new mongoose.Schema({
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "user", // basically from the user model (collection -> user)
        required : [true,"Account must be associated with the user"],
        index : true
    },
    status : {
        type : String,
        enum : {
            values : ['ACTIVE','FROZEN','CLOSED'],
            message : "Status can be either ACTIVE, FROZEN or CLOSED"
        },
        default : "ACTIVE"

    },
    currency : {
        type : String,
        required : [true, "Currency is required for creating an account"],
        default : "INR"
    },
},{
    timestamps : true
}); 

// compund index
// indexing -> user, status (user toh find krege, status ke hisab se bhi find krr payege)
accountSchema.index({user:1, status : 1});

const accountModel = mongoose.model("account",accountSchema);

module.exports = accountModel;