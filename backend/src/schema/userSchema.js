const userSchema = `
   enum Role{
     admin
     user
     manager
   }

    type User implements Node
    {
        id:ID!
        email:String!
        name:String!
        role:Role!

    }

`;

export default userSchema;