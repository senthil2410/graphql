
const userSchema=`
   enum Role{
     admin
     user
     manager
   }

    type User
    {
        id:ID!
        email: String!
        name:String!
        role:Role!

    }

`;

export default userSchema