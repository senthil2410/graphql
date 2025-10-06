import { gql } from '@apollo/client';


const USER_FIELDS = gql`
  fragment UserFields on User {
    id
    name
    email
    role
  }
`;


export const GET_USERS=gql`
  query GetUsers{
    getUsers{
    ...UserFields
    }
  }
  ${USER_FIELDS}
`;

export const UPDATE_USER = gql`
  mutation UpdateUser($id: ID!, $input: UpdateUserInput) {
  updateUser(id: $id, input: $input) {
    ...UserFields
  }
}
   ${USER_FIELDS}
`;

export const DELETE_USER = gql`
  mutation DeleteUser($id: ID!) {
    deleteUser(id: $id)
  }
`;

export const GET_USER = gql`
  query GetUser($id: String, $email: String) {
    getUser(id: $id, email: $email) {
      id
      name
      email
      role
    }
  }
`;