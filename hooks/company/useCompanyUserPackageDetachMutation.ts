import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

export const AdminApp_Company_UserPackage_detach = gql`
  mutation AdminApp_Company_UserPackage_detach($payload: CompanyDetachUserPackageInput!) {
    AdminApp_Company_UserPackage_detach( payload: $payload)
  }
`;

export const useCompanyUserPackageDetachMutation = () => {
  const [detachUserPackage, { data, loading, error }] = useMutation<any>(
    AdminApp_Company_UserPackage_detach
  );

  return {
    data: data?.AdminApp_Company_UserPackage_detach,
    detachUserPackage,
    loading,
    error
  };
};
