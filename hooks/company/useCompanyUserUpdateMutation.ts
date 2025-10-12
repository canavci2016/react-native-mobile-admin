import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

const AdminApp_Company_User_update = gql`
  mutation AdminApp_Company_User_update(
    $userId: String!
    $payload: UserUpdateInput!
  ) {
    AdminApp_Company_User_update(userId: $userId, payload: $payload)
  }
`;

export const useCompanyUserUpdateMutation = () => {
  const [updateCompanyUser, { data, loading }] = useMutation<any>(
    AdminApp_Company_User_update
  );

  return {
    data: data?.AdminApp_Company_User_update,
    updateCompanyUser,
    loading,
  };
};
