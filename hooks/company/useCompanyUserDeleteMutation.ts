import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

const AdminApp_Company_User_delete = gql`
  mutation AdminApp_Company_User_delete($id: String!) {
    AdminApp_Company_User_delete(id: $id)
  }
`;

export const useCompanyUserDeleteMutation = () => {
  const [deleteCompanyUser, { data, loading }] = useMutation<any>(
    AdminApp_Company_User_delete
  );

  return {
    data: data?.AdminApp_Company_User_delete,
    deleteCompanyUser,
    loading,
  };
};
