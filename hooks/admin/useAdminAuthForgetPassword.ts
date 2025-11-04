import { gql, TypedDocumentNode } from "@apollo/client";

type TAdminApp_Auth_ForgetPassword = {
  AdminApp_Auth_ForgetPassword: boolean;
};

export const AdminApp_Auth_ForgetPassword: TypedDocumentNode<TAdminApp_Auth_ForgetPassword> = gql`
  query AdminApp_Auth_ForgetPassword($userNameOrEmail: String!) {
    AdminApp_Auth_ForgetPassword(userNameOrEmail: $userNameOrEmail)
}`;