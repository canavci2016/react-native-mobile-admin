import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

export const AdminApp_Company_UserPackage_delete = gql`
  mutation AdminApp_Company_UserPackage_delete($id: String!) {
    AdminApp_Company_UserPackage_delete(id: $id)
  }
`;

export const useCompanyUserPackageDeleteMutation = () => {
  const [deleteUserPackage, { data, loading }] = useMutation<any>(
    AdminApp_Company_UserPackage_delete
  );

  return {
    data: data?.AdminApp_Company_UserPackage_delete,
    deleteUserPackage,
    loading,
  };
};
