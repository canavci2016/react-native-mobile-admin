import { gql, TypedDocumentNode } from "@apollo/client";

type GetAdminAuthProfileQuery = {
  AdminApp_Auth_profile: {
    enableUserPackageSystem: boolean;
    companyId: string;
  };
};

export const AdminApp_Auth_profile: TypedDocumentNode<GetAdminAuthProfileQuery> = gql`
  query AdminApp_Auth_profile {
    AdminApp_Auth_profile {
      enableUserPackageSystem
      companyId
    }
  }
`;
