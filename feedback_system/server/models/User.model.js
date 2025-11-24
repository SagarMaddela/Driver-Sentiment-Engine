import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,    
        trim: true
    },

    password: {
        type: String,
        required: true,
        minlength: 6
    },

    role: {
        type: String,
        enum: ["User", "Admin","Driver"],
        default: "User",
        required: true
    },
    score:{
        type: Number,
        default: 0
    },
    
    count:{
      type: Number,
      default: 0
    }
});

export default mongoose.model("User", userSchema);
