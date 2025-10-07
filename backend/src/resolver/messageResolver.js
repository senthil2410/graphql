import Message from "../models/Messages.js";
import { PubSub } from 'graphql-subscriptions';

const pubsub = new PubSub();
const NEW_MESSAGE='NEW_MESSAGE';
const messageResolver={
    Query:{
        messages:async()=>
        {
            return await Message.find().sort({createdAt:-1})
        }
    },
    Mutation:{
        sendMessage:async(_parent,{content})=>
        {
           const message =await Message.create({content});
           pubsub.publish(NEW_MESSAGE,{newMessage:message})
           return message;
        }
    },
    Subscription:{
        newMessage:{
             subscribe: () => pubsub.asyncIterableIterator(NEW_MESSAGE),
        }
    }
}

export default messageResolver;