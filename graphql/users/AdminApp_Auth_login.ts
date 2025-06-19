import { gql } from "@apollo/client";

export const AdminApp_Auth_login = gql`
  mutation AdminApp_Auth_login($password: String!, $userName: String!) {
    AdminApp_Auth_login(password: $password, userName: $userName) {
      access_token
      role
    }
  }
`;
