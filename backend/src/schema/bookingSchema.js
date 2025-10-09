const bookingSchema=`

input BookingInput {
  roomId: ID!
  checkInDate: String!
  checkOutDate: String!
}

type Booking {
  id: ID!
  user: User!
  room: Room!
  checkInDate: String!
  checkOutDate: String!
  status: String!
  createdAt: String!
  updatedAt: String!
}
  `
  export default bookingSchema;