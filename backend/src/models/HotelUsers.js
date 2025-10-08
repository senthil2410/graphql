import mongoose from "mongoose";

const hotelUserSchema=new mongoose.Schema({
        name:{type:String,required:true},
        email:{type:String,required:true,unique:true},
        password:{type:String,required:true},
        role:{type:String,enum:['admin','guest','staff'],default:'guest'}

    }
);

const HotelUser=new mongoose.model("HotelUser",hotelUserSchema);

export default HotelUser;