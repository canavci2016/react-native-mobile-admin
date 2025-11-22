import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

export const AdminApp_Company_UserPackage_add = gql`
  mutation AdminApp_Company_UserPackage_add(
    $payload: CompanyAddUserPackageInput!
  ) {
    AdminApp_Company_UserPackage_add(payload: $payload)
  }
`;

export const useCompanyUserPackageAddMutation = () => {
  const [addCompanyUserPackage, { data, loading, error }] = useMutation<any>(
    AdminApp_Company_UserPackage_add
  );

  return {
    data: data?.AdminApp_Company_UserPackage_add,
    addCompanyUserPackage,
    loading,
    error
  };
};
