import Room from "../models/Room.js";

const roomResolver=
{
    Room:
    {
      number(room)
      {
        console.warn("Deprecated value");
        return room.roomNumber
      },
      roomNumber(room)
      {
        return room.roomNumber
      },
      type(room) 
      {
        return room.type;
      },
      price(room)
      {
        return room.price
      },
      available(room)
      {
        return room.available
      },
      createdBy(room)
      {
        return room.createdBy
      }
      
    },

    Mutation:
    {
        createRoom:async(_parent,{input},context)=>
        {
            try
            {
                const user = context.user;

                if (!user)
                {
                    throw new Error("Authentication Required");
                }

                if(user.role!=='admin')
                {
                   throw new Error("Admin can only create the room");
                }
               const {roomNumber,price,type}=input;

               const existingRoom=await Room.findOne({roomNumber});

               if(existingRoom)
               {
                throw new Error("Room already exists");
               }

               const room=new Room(
                {
                    roomNumber:roomNumber,
                    price:price,
                    type:type,
                    createdBy:user.id,
                    available:true
                }
               )

               await room.save();

               return room.populate("createdBy");
            }
            catch(err)
            {
                throw new Error(`Failed to create room: ${err.message}`);

            }   
        },

        updateRoom:async(_parent,{id,input},context)=>
        {
            try{
                const user=context.user;

                if(!user)
                {
                    throw new Error("Authentication required");
                }

                if(user.role!=='admin')
                {
                   throw new Error("Admin can only create the room");
                }

                const updateInput={};

                if(input.price)
                {
                    updateInput.price=input.price;
                }

                if(input.type)
                {
                    updateInput.type=input.type;
                }

                const updateRoom=await Room.findByIdAndUpdate(id,updateInput,{new:true});

                if(!updateRoom)
                {
                    throw new Error("Room not Found");
                }

                return{
                    id:updateRoom._id,
                    number:updateRoom.roomNumber,
                    roomNumber: updateRoom.roomNumber,
                    price:updateRoom.price,
                    type:updateRoom.type,
                    available:updateRoom.available

                }
            }
            catch(err)
            {
                throw new Error(`Failed to update the room ${err.message}`);       
            }
        }
    },
    Query:
    {
        getRoomByNumber:async(_parent,{number})=>
        {
            try
            {
             const room = await Room.findOne({ roomNumber: number }).populate("createdBy");
             if (!room) 
             {
              throw new Error("Room not found");
             }
             return room
            }
            catch(err)
            {
                 throw new Error(`Failed to get the room ${err.message}`);       
            }
        }
            


    }
    
}


export default roomResolver;