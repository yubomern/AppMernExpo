import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  phone: { 
    type: String, 
    required: true, 
    unique: true,
    match: [/^\+216\s?\d{8}$/, 'Please enter a valid phone number']
  },
  name: { type: String },
  profileImage: { type: String },
}, {
  timestamps: true
});

export default mongoose.model("User", UserSchema);
