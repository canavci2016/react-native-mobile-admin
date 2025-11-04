import { gql, TypedDocumentNode } from "@apollo/client";

type GetAdminEmployeeListQuery = {
  AdminApp_Employee_list: {
    id: string;
    name: string;
    lastName: string;
    email: string;
    userName: string;
    phone: string;
    photoUrl: string;
  }[];
};

export const AdminApp_Employee_list: TypedDocumentNode<GetAdminEmployeeListQuery> = gql`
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
