import { gql } from "@apollo/client";

export const AdminApp_Auth_SetDeviceToken = gql`
  mutation AdminApp_Auth_SetDeviceToken($payload:String!) {
    AdminApp_Auth_SetDeviceToken(token:$payload)
  }
`;

