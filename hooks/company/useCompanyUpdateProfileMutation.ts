import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

const AdminApp_Company_updateProfile = gql`
  mutation AdminApp_Company_updateProfile($payload: CompanySelfUpdateInput!) {
    AdminApp_Company_updateProfile(payload: $payload)
  }
`;

export const useCompanyUpdateProfileMutation = () => {
  const [updateCompanyProfile, { data, loading }] = useMutation<any>(
    AdminApp_Company_updateProfile
  );

  return {
    data: data?.AdminApp_Company_updateProfile,
    updateCompanyProfile,
    loading,
  };
};
