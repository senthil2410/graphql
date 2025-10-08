const productSchema = `
type Product implements Node
  {
    id: ID!
    name: String!
    price: Float!
    category: String!
    stock: Int!
    inActive: Boolean!
    admin: User!
  }

`;

export default productSchema;
