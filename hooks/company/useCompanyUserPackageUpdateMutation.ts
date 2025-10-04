import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

export const AdminApp_Company_UserPackage_update = gql`
  mutation AdminApp_Company_UserPackage_update(
    $id: String!
    $payload: CompanyUpdateUserPackageInput!
  ) {
    AdminApp_Company_UserPackage_update(id: $id, payload: $payload)
  }
`;

export const useCompanyUserPackageUpdateMutation = () => {
  const [updateCompanyUserPackage, { data, loading }] = useMutation<any>(
    AdminApp_Company_UserPackage_update
  );

  return {
    data: data?.AdminApp_Company_UserPackage_update,
    updateCompanyUserPackage,
    loading,
  };
};
