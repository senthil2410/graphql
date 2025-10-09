const roomSchema=`
enum Type
{
  single
  double
  deluxe
}

type Room
{
  id:ID!,
  roomNumber:Int
  number: Int @deprecated(reason: "Use 'roomNumber'")
  type:Type!
  price:Int!
  available:Boolean!
  createdBy:HotelUser!
}

input RoomInput
{
  roomNumber:Int
  type:Type!
  price:Int!
}

input UpdateRoomInput
{
  price:Int
  type:Type
}
`

export default roomSchema;