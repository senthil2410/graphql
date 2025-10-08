 const orderSchema=`
 type OrderItem {
  productId: Product!
  name: String!
  quantity: Int!

}

type Order {
  id: ID!
  customer: User!
  items: [OrderItem!]!
  price: Float! 
}

input OrderItemInput {
  productId: ID!
  name: String!
  quantity: Int!
}

input OrderInput {
  customerId: ID!
  items: [OrderItemInput!]!
}

input OrderItemUpdate{
  productId: ID!
  quantity: Int!
}

  `
  export default orderSchema;