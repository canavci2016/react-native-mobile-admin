import { AdminApp_User_list } from "@/hooks/admin/useAdminUserListQuery";
import { useQuery } from "@apollo/client/react";
import { View } from "tamagui";
import DropdownInput from "../inputs/DropDownInput";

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
      label: `${item.name} ${item.lastName}`,
      value: item.id,
    })) || [];

  return (
    <View style={{ width: "100%", marginBlockEnd: 20 }}>
      <DropdownInput
        onFocus={() => {
          refetch();
        }}
        icon="user"
        data={userList}
        label="Müşteriler"
        val={user}
        setVal={setUser}
      />
    </View>
  );
}
