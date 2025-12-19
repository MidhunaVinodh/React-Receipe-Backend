import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    dob: String,
    place: String,
  },
  { timestamps: true }
);

const ReceipeUser = mongoose.model("ReceipeUser", userSchema);
export default ReceipeUser;

