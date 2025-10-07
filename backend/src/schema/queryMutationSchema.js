

const queryMutationSchema=`
  type Query 
    {
        getUserByEmail(email: String!): User
        getUser(email:String id:String):User
        getUsers: [User!]!

        getProduct(id: ID!): Product
        getProducts: [Product!]!

        getOrder(id: ID!): Order
        getOrders: [Order!]!
    }
        input UpdateUserInput {
            name: String
            email:String
            password: String
            role: String
        }
        input OrderItemInput {
            productId: ID!
            name: String!
            quantity: Int!
        }

         input CreateOrderInput {
            customerId: ID!
            items: [OrderItemInput!]!
            price: Float!
        }

    type Mutation 
    {
        createUser(email: String!, name: String!, password: String!,role: Role!): User
        updateUser(id: ID!, input: UpdateUserInput): User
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

        createOrder(input: OrderInput!): Order

        deleteProduct(id: ID!): Boolean!

    }`

    export default queryMutationSchema;