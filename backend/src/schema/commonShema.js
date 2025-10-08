const commonSchema=`
  interface Node {
    id: ID!
  }

  extend type Query {
    node(id: ID!): Node
  }
`

export default commonSchema;