import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

const AdminApp_Company_UserPackage_attach = gql`
  mutation AdminApp_Company_UserPackage_attach(
    $payload: CompanyAttachUserPackageInput!
  ) {
    AdminApp_Company_UserPackage_attach(payload: $payload)
  }
`;

export const useCompanyUserPackageAttachMutation = () => {
  const [attachPackage, { data, loading }] = useMutation<any>(
    AdminApp_Company_UserPackage_attach
  );

  return {
    data: data?.AdminApp_Company_UserPackage_attach,
    attachPackage,
    loading,
  };
};
