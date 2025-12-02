import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

const AdminApp_Company_User_add = gql`
  mutation AdminApp_Company_User_add($payload: UserAddInput!) {
    AdminApp_Company_User_add(payload: $payload){
    id
    userName
    name
    email
    }
  }
`;

export const useCompanyUserAddMutation = () => {
  const [addCompanyUser, { data, loading, error }] = useMutation<any>(
    AdminApp_Company_User_add
  );

  return {
    data: data?.AdminApp_Company_User_add,
    addCompanyUser,
    loading,
    error,
  };
};
