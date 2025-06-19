import { gql } from "@apollo/client";

export const AdminApp_Employee_updateProfile = gql`
  mutation AdminApp_Employee_updateProfile($payload: UpdateProfileInput!) {
    AdminApp_Employee_updateProfile(payload: $payload)
  }
`;
