const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
     email : {
        type : String,
        required : [true,"Email is required for creating a user"],
        trim : true,
        lowercase : true, // to_lowercase()
        unique : [true,'Email already exists'],
        match : [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,'Please fill a valid email address']
     },
     name : {
        type : String,
        required : [true,'Name is required to creating account']
     },
     password : {
        type : String,
        required : [true,'Password is required'],
        minlength : [6,"Password should contain atleast 6 chars"],
        select : false // it means jbb bhi hum koi query krege tbb password nhi fetch hoga
     }
}, {
    timestamps : true // only want timestamp one
   }
);

// hum password ko directly DB m store nhi krte
// isko encrypt krege -> hashing(one way) -> npm i bcryptjs

// middleware
userSchema.pre("save",async function(){

     if(!this.isModified("password")){
        return;
     }
     // agr modify hua h -> encrypt
     const hash = await bcrypt.hash(this.password,10);
     this.password = hash;
     
     return;

})
// user defined function bnaya -> to check weather the password enetrd during login is correct or not?
userSchema.methods.comparePassword = async function(password) {

    return await bcrypt.compare(password,this.password);
}


const userModel = mongoose.model('user',userSchema);

module.exports = userModel;