import mongoose from "mongoose";

const roomSchema = new mongoose.Schema({
    number: { type: Number, unique: true, required: true },
    type: { type: String, required: true },  
    price: { type: Number, required: true },
    available: { type: Boolean, default: true },
    createdBy:{type: mongoose.Schema.Types.ObjectId,ref: 'HotelUser',required: true},
});

const Room=new mongoose.model("Room",roomSchema);

export default Room;


