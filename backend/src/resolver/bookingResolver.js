import Booking from "../models/Bookings.js";
import Room from "../models/Room.js";

const bookingResolver=
{
    Mutation:
    {
      createBooking: async(_parent, { input }, context) =>
      {
            try 
            {
            const user = context.user;
            if(!user)
            {
                throw new Error("Authentication required");
            }

            const { roomId, checkInDate, checkOutDate } = input;
            const room = await Room.findById(roomId);

            if (!room) {
            throw new Error("Room not found");
            }

            if (!room.available) {
            throw new Error("Not available");
            }

            const newBooking = new Booking({
            user: user.id,
            room: roomId,
            checkInDate,
            checkOutDate,
            status: 'pending',
            });

            await newBooking.save();

            room.available = false;
            await room.save();

             const Bookings = await Booking.findById(newBooking._id).populate("user") .populate("room");

             return Bookings;
        }
        catch(err)
        {
            throw new Error(`Failed to create bookings:${err.message}`);
        }
      }
    }
}

export default bookingResolver;
