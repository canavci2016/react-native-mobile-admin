import { gql, TypedDocumentNode } from "@apollo/client";

type GetAdminUserListQuery = {
  AdminApp_User_list: {
    id: string;
    name: string;
    lastName: string;
    email: string;
    phone: string;
    userName: string;
    activePackageId: string | null;
  }[];
};

export const AdminApp_User_list: TypedDocumentNode<GetAdminUserListQuery> = gql`
  query AdminApp_User_list($pagination: PaginationInput,$q: String) {
    AdminApp_User_list(pagination: $pagination,q: $q) {
      id
      name
      lastName
      email
      phone
      userName
      activePackageId
    }
  }
`;
