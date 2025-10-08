
const hotelUsersSchema=`
   enum Role{
     guest
     admin
     staff
   }

    type HotelUser 
    {
      id:ID!
      email: String!
      name:String!
      role:Role!

    }

    type AuthPayload 
    {
       token: String!
       user: HotelUser!
    }

    input RegisterInput 
    {
      email: String!
      name: String!
      password: String!
      role: Role
    }

    input LoginInput
    {
      email: String!
      password: String!
    }

`;

export default hotelUsersSchema;