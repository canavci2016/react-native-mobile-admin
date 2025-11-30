import { gql, TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";

type GetAdminUserCountQuery = {
  AdminApp_User_Count: number;
};

export const AdminApp_User_Count: TypedDocumentNode<GetAdminUserCountQuery> = gql`
  query AdminApp_User_Count($q: String) {
    AdminApp_User_Count(q:$q)
  }
`;


export const useAdminUserCountQuery = () => {
  const {
    loading,
    error,
    data,
    refetch,
  } = useQuery(AdminApp_User_Count);

  return [data?.AdminApp_User_Count || 0, refetch, loading, error]
};