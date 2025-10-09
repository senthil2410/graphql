

const queryMutationSchema=`
  type Query 
    {
        getUserByEmail(email: String!): User
        getUser(email:String id:String):User
        getUsers: [User!]!

        getProduct(id: ID!): Product
        getProducts: [Product!]!
        getProductsPagenation(cursor:ID!,limit:Int!):ProductsPage

        getOrder(id: ID!): Order
        getOrders: [Order!]!
        node(id: ID!): Node
        getOrdersPagenation(offSet:Int!,limit:Int!):[Order!]!

        getHotelUsers(offset:Int!,limit:Int!):[HotelUser!]!
        getHotelUser(id:ID!):HotelUser
        getRoomByNumber(number:Int!):Room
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

        updateOrder(orderId: ID!, items: [OrderItemUpdate!]!): Order!

        deleteOrder(orderId: ID!): Boolean!

        registerUser(input: RegisterInput!): AuthPayload!
        login(input: LoginInput!): AuthPayload!

        createRoom(input:RoomInput):Room
        updateRoom(id:ID!,input:UpdateRoomInput):Room

        createBooking(input: BookingInput!): Booking!
        

    }`

    export default queryMutationSchema;