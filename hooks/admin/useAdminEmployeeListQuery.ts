import { gql } from "@apollo/client";

export const AdminApp_Employee_list = gql`
  query AdminApp_Employee_list($pagination: PaginationInput) {
    AdminApp_Employee_list(pagination: $pagination) {
    id
    name
    lastName
    email
    userName
    phone
    photoUrl
    }
  }
`;
