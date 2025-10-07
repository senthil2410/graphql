import mongoose from "mongoose";

const MessageSchema=new mongoose.Schema(
    {
        content:{type:String,required:true}
    }
)

const Message=new mongoose.model('Message',MessageSchema);

export default Message;
