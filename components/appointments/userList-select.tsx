import { AdminApp_User_list } from "@/hooks/admin/useAdminUserListQuery";
import { useQuery } from "@apollo/client/react";
import { View } from "tamagui";
import SelectInput from "../inputs/SelectInput";

export default function UserListSelect({
  setUser,
  user,
}: {
  setUser: (val: any) => void;
  user: any;
}) {
  const {
    loading,
    error,
    data: userListData,
    refetch,
  } = useQuery(AdminApp_User_list, {
    variables: { pagination: { number: 1, length: 100 } },
  });

  const userList =
    userListData?.AdminApp_User_list?.map((item: any) => ({
      ...item,
      fullName: `${item.name} ${item.lastName}`,
    })) || [];

  return (
    <View style={{ width: "100%", marginBlockEnd: 20 }}>
      <SelectInput
        options={userList}
        setVal={setUser}
        val={user}
        valueKey="id"
        labelKey="fullName"
        label="Kullanıcı"
      />
    </View>
  );
}
