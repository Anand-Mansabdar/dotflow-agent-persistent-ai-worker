import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    maxlength: 50,
    trim: true
  },
  email: {
    type: String,
    required: true,
    maxlength: 100,
    trim: true,
    lowercase: true,
    unique: true
  },
  password: {
    type: String,
    required: true,
  }
}, {timestamps: true});

const userModel = mongoose.model("User", userSchema);

export default userModel;
