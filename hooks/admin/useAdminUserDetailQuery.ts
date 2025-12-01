import { gql, TypedDocumentNode } from "@apollo/client";

type GetAdminUserDetailQuery = {
  AdminApp_User_detail: {
    id: string;
    name: string;
    lastName: string;
    email: string;
    phone: string;
    userName: string;
    activePackageId: string | null;
  };
};

export const AdminApp_User_detail: TypedDocumentNode<GetAdminUserDetailQuery> = gql`
  query AdminApp_User_detail($id: String!) {
    AdminApp_User_detail(id: $id) {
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
