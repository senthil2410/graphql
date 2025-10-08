const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
      user: {type: mongoose.Schema.Types.ObjectId,ref: 'HotelUser',required: true},
      room: {type: mongoose.Schema.Types.ObjectId,ref: 'Room',required: true},
      checkInDate: {type: Date,required: true},
      checkOutDate: {type: Date,required: true},
      status: {type: String,enum: ['pending', 'confirmed', 'cancelled'],default: 'pending'},
},
 {timestamps:true}
);

const Booking=new mongoose.model('Booking',bookingSchema);

export default Booking;

