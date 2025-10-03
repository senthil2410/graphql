const queryMutationSchema=`
  type Query 
    {
        getUserByEmail(email: String!): User
        getUser(email:String id:String):User
        getUsers: [User!]!

        getProduct(id: ID!): Product
        getProducts: [Product!]!
    }

    type Mutation 
    {
        createUser(email: String!, name: String!, password: String!,role: Role!): User
        updateUser(id: ID!, name: String, password: String,role: Role): User
        deleteUser(id: ID!): Boolean

        createProduct(
            name: String!
            price: Float!
            category: String!
            stock: Int!
            inActive: Boolean
            adminId: ID!
            ): Product

        updateProduct(
            id: ID!
            name: String
            price: Float
            category: String
            stock: Int
            inActive: Boolean
            ): Product

    }`

    export default queryMutationSchema;