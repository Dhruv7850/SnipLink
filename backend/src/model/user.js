const mongoose = require("mongoose")


const userSchema = new mongoose.Schema({
    name:{
        type:String,
        trim: true,
        required: true
    },
    email: {
        type: String,
        unique: true,
        lowercase: true,
        trim: true,
        required: true
    },
    password :{
        type: String,
        select: false,
        required: true
    }
},{timestamps : true})

userSchema.set("toJSON", {
    transform: function (_doc, ret) {
        delete ret.password;
        delete ret.__v;
        return ret;
    }
});

const User = mongoose.model("user", userSchema);

module.exports = User
