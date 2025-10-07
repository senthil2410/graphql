const messageSchema=`
 type Message
 {
   id:ID!
   content:String!
 }

 type Query
 {
  messages:[Message!]!
 }

 type Mutation
 {
  sendMessage(content:String!):Message!
 }

 type Subscription
 {
  newMessage:Message!
 }

`;

export default messageSchema;