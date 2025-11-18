import { gql, TypedDocumentNode } from "@apollo/client";


type TAdminAppAuthRegisterInput = {
  AdminApp_Auth_Register: {
    access_token: string;
    role: string;
  };
};

export const AdminApp_Auth_Register: TypedDocumentNode<TAdminAppAuthRegisterInput> = gql`
  mutation AdminApp_Auth_Register($payload:AdminAppAuthRegisterInput!) {
    AdminApp_Auth_Register(payload:$payload){
      access_token
      role
    }
  }
`;
