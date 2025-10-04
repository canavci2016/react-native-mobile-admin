import { APPOINTMENT_STATUSES } from "@/constants/enums";
import { useCompanyAppointmentAcceptMutation } from "@/hooks/company/useCompanyAppointmentAcceptMutation";
import { useCompanyAppointmentRejectMutation } from "@/hooks/company/useCompanyAppointmentRejectMutation";
import { useEmployeeAppointmentAcceptMutation } from "@/hooks/employee/useEmployeeAppointmentAcceptMutation";
import { useEmployeeAppointmentRejectMutation } from "@/hooks/employee/useEmployeeAppointmentRejectMutation";
import useUserRole from "@/hooks/useUserRole";
import { Appointment } from "@/interfaces/Appointment";
import AntDesign from "@expo/vector-icons/AntDesign";
import Feather from "@expo/vector-icons/Feather";
import moment from "moment";
import React, { useCallback, useState } from "react";
import { StyleSheet } from "react-native";
import { Button, Dialog, Text, TextArea, View } from "tamagui";
import LoadingOverlay from "../feedbacks/LoadingOverlay";

type AppointmentCardItemProps = {
  item: Appointment;
  refetch: any;
};

const AppointmentCardItem = ({ item, refetch }: AppointmentCardItemProps) => {
  const { isCompany, isLoading } = useUserRole();
  const [comment, setComment] = useState(item.comment);
  const { rejectCompanyAppointment, loading: companyRecetjLoading } =
    useCompanyAppointmentRejectMutation();
  const { rejectEmployeeAppointment, loading: employeeRejectLoading } =
    useEmployeeAppointmentRejectMutation();
  const { acceptCompanyAppointment, loading: companyAcceptLoading } =
    useCompanyAppointmentAcceptMutation();
  const { acceptEmployeeAppointment, loading: employeeAcceptLoading } =
    useEmployeeAppointmentAcceptMutation();

  const renderStatusItem = (item: Appointment) => {
    console.log(item.status);
    if (item.status === APPOINTMENT_STATUSES.ACCEPTED) {
      return (
        <Text
          style={{
            backgroundColor: "#E8FFD7",
            color: "#004030",
            fontSize: 12,
            padding: 4,
            borderRadius: 8,
          }}
        >
          Onaylandı
        </Text>
      );
    } else if (item.status === APPOINTMENT_STATUSES.PENDING) {
      return (
        <Text
          style={{
            backgroundColor: "#FCF8DD",
            color: "#FFBC4C",
            fontSize: 12,
            padding: 4,
            borderRadius: 8,
          }}
        >
          Onay Bekliyor
        </Text>
      );
    } else if (item.status === APPOINTMENT_STATUSES.REJECTED) {
      return (
        <Text
          style={{
            backgroundColor: "#FFD8D8",
            color: "#ED3500",
            fontSize: 12,
            padding: 4,
            borderRadius: 8,
          }}
        >
          Reddedildi
        </Text>
      );
    } else {
      return (
        <Text
          style={{
            backgroundColor: "#FFD8D8",
            color: "#ED3500",
            fontSize: 12,
            padding: 4,
            borderRadius: 8,
          }}
        >
          Bulunamadı
        </Text>
      );
    }
  };

  const renderConfirmationButton = (item: Appointment) => {
    const [open, setOpen] = useState(false);
    const [isAccept, setIsAccept] = useState(false);

    const handleReject = useCallback(() => {
      if (!isLoading) {
        isCompany
          ? rejectCompanyAppointment({
              variables: {
                id: item.id,
                comment: comment,
              },
              onCompleted() {
                refetch();
                setOpen(false);
              },
            })
          : rejectEmployeeAppointment({
              variables: {
                id: item.id,
                comment: comment,
              },
              onCompleted() {
                refetch();
                setOpen(false);
              },
            });
      }
    }, [isLoading, isCompany, item, comment]);

    const handleApprove = useCallback(() => {
      if (!isLoading) {
        isCompany
          ? acceptCompanyAppointment({
              variables: {
                id: item.id,
                comment: comment,
              },
              onCompleted() {
                refetch();
                setOpen(false);
              },
            })
          : acceptEmployeeAppointment({
              variables: {
                id: item.id,
                comment: comment,
              },
              onCompleted() {
                refetch();
                setOpen(false);
              },
            });
      }
    }, [isLoading, isCompany, item, comment]);

    if (item.status === APPOINTMENT_STATUSES.REJECTED) {
      return (
        <Dialog
          open={open}
          onOpenChange={setOpen}
          modal
          key={`${item.id}_${item?.status}`}
        >
          <Dialog.Trigger asChild>
            <Button
              size="$3"
              theme={"green"}
              color={"green"}
              onPress={() => setOpen(true)}
            >
              Onayla
            </Button>
          </Dialog.Trigger>
          <Dialog.Portal
            key={`${item.createdAt}_${item?.status}`}
            style={{ padding: 12 }}
          >
            <Dialog.Overlay key={`${item.userId}_${item?.status}`} />
            <Dialog.Content>
              <Dialog.Title size={"$5"} mb={10}>
                Randevu Onayla
              </Dialog.Title>
              <Dialog.Description>
                <View style={{ flex: 1, gap: 20 }}>
                  <Text>
                    {moment(item.employeeAvailability.availableDate).format(
                      "DD.MM.YYYY"
                    )}{" "}
                    tarih ve {item.employeeAvailability.startTime} -{" "}
                    {item.employeeAvailability.endTime} saat aralığındaki
                    randevu onaylanacaktır. Bu işlemi onaylıyor musunuz?
                  </Text>
                  <TextArea
                    placeholder="Yorum yazınız"
                    onChangeText={(e) => setComment(e)}
                    width={"100%"}
                  />
                </View>
              </Dialog.Description>

              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginTop: 20,
                }}
              >
                <Dialog.Close asChild>
                  <Button variant="outlined">Kapat</Button>
                </Dialog.Close>
                <Button theme={"green"} color={"green"} onPress={handleApprove}>
                  Onayla
                </Button>
              </View>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog>
      );
    } else if (item.status === APPOINTMENT_STATUSES.ACCEPTED) {
      return (
        <Dialog
          open={open}
          onOpenChange={setOpen}
          modal
          key={`${item.id}_${item?.status}`}
        >
          <Dialog.Trigger asChild>
            <Button
              size="$3"
              variant="outlined"
              theme={"red"}
              color={"red"}
              onPress={() => setOpen(true)}
            >
              İptal Et
            </Button>
          </Dialog.Trigger>
          <Dialog.Portal
            key={`${item.createdAt}_${item?.status}`}
            style={{ padding: 12 }}
          >
            <Dialog.Overlay key={`${item.userId}_${item?.status}`} />
            <Dialog.Content>
              <Dialog.Title size={"$5"} mb={10}>
                Randevu İptali
              </Dialog.Title>
              <Dialog.Description>
                <View style={{ flex: 1, gap: 20 }}>
                  <Text>
                    {moment(item.employeeAvailability.availableDate).format(
                      "DD.MM.YYYY"
                    )}{" "}
                    tarih ve {item.employeeAvailability.startTime} -{" "}
                    {item.employeeAvailability.endTime} saat aralığındaki
                    randevu silinecektir. Bu işlemi onaylıyor musunuz?
                  </Text>
                  <TextArea
                    placeholder="Yorum yazınız"
                    onChangeText={(e) => setComment(e)}
                    width={"100%"}
                  />
                </View>
              </Dialog.Description>

              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginTop: 20,
                }}
              >
                <Dialog.Close asChild>
                  <Button variant="outlined">Kapat</Button>
                </Dialog.Close>
                <Button theme={"red"} color={"red"} onPress={handleReject}>
                  İptal Et
                </Button>
              </View>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog>
      );
    } else if (item.status === APPOINTMENT_STATUSES.PENDING) {
      return (
        <Dialog
          open={open}
          onOpenChange={setOpen}
          modal
          key={`${item.id}_${item?.status}`}
        >
          <Dialog.Trigger asChild>
            <View
              style={{
                flex: 1,
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Button
                size="$3"
                theme={"green"}
                color={"green"}
                onPress={() => {
                  setOpen(true);
                  setIsAccept(true);
                }}
              >
                Onayla
              </Button>
              <Button
                size="$3"
                variant="outlined"
                theme={"red"}
                color={"red"}
                onPress={() => {
                  setOpen(true);
                  setIsAccept(false);
                }}
              >
                İptal Et
              </Button>
            </View>
          </Dialog.Trigger>
          <Dialog.Portal
            key={`${item.createdAt}_${item?.status}`}
            style={{ padding: 12 }}
          >
            <Dialog.Overlay key={`${item.userId}_${item?.status}`} />
            <Dialog.Content>
              <Dialog.Title size={"$5"} mb={10}>
                {isAccept ? "Randevu Onayla" : "Randevu İptali"}
              </Dialog.Title>
              <Dialog.Description>
                <View style={{ flex: 1, gap: 20 }}>
                  {isAccept ? (
                    <Text>
                      {moment(item.employeeAvailability.availableDate).format(
                        "DD.MM.YYYY"
                      )}{" "}
                      tarih ve {item.employeeAvailability.startTime} -{" "}
                      {item.employeeAvailability.endTime} saat aralığındaki
                      randevu onaylanacaktır. Bu işlemi onaylıyor musunuz?
                    </Text>
                  ) : (
                    <Text>
                      {moment(item.employeeAvailability.availableDate).format(
                        "DD.MM.YYYY"
                      )}{" "}
                      tarih ve {item.employeeAvailability.startTime} -{" "}
                      {item.employeeAvailability.endTime} saat aralığındaki
                      randevu silinecektir. Bu işlemi onaylıyor musunuz?
                    </Text>
                  )}

                  <TextArea
                    placeholder="Yorum yazınız"
                    onChangeText={(e) => setComment(e)}
                    width={"100%"}
                  />
                </View>
              </Dialog.Description>

              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginTop: 20,
                }}
              >
                <Dialog.Close asChild>
                  <Button variant="outlined">Kapat</Button>
                </Dialog.Close>
                {isAccept ? (
                  <Button
                    theme={"green"}
                    color={"green"}
                    onPress={handleApprove}
                  >
                    Onayla
                  </Button>
                ) : (
                  <Button theme={"red"} color={"red"} onPress={handleReject}>
                    İptal Et
                  </Button>
                )}
              </View>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog>
      );
    } else {
      return (
        <React.Fragment>
          <Text>İşlem yok!</Text>
        </React.Fragment>
      );
    }
  };

  return (
    <View style={styles.item}>
      {(companyRecetjLoading ||
        companyAcceptLoading ||
        employeeRejectLoading ||
        employeeAcceptLoading) && <LoadingOverlay />}
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          flex: 1,
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
        }}
      >
        <Text
          style={{
            fontSize: 14,
            fontWeight: 700,
          }}
        >
          {item.employee.name} {item.employee.lastName}
        </Text>
        {renderStatusItem(item)}
      </View>

      <View
        style={{
          display: "flex",
          flexDirection: "row",
          flex: 1,
          alignItems: "center",
          justifyContent: "space-between",
          gap: 20,
        }}
      >
        <View
          style={{
            display: "flex",
            alignItems: "center",
            gap: 5,
            flexDirection: "row",
          }}
        >
          <AntDesign name="user" size={14} color="black" />
          <Text style={{ fontSize: 14, fontWeight: 700 }}>
            {item.user.name} {item.user.lastName}
          </Text>
        </View>
        <View
          style={{
            display: "flex",
            alignItems: "center",
            gap: 5,
            flexDirection: "row",
          }}
        >
          <Feather name="calendar" size={14} color="#555879" />
          <Text
            style={{
              fontSize: 14,
              color: "#555879",
            }}
          >
            {moment(item.employeeAvailability.availableDate).format(
              "DD.MM.YYYY"
            )}
          </Text>
        </View>
        <View
          style={{
            display: "flex",
            alignItems: "center",
            gap: 5,
            flexDirection: "row",
          }}
        >
          <AntDesign name="clock-circle" size={14} color="#555879" />
          <View
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: 5,
            }}
          >
            <Text
              style={{
                fontSize: 14,
                color: "#555879",
              }}
            >
              {moment(item.employeeAvailability.startTime, "HH:mm:ss").format(
                "HH:mm"
              )}{" "}
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: "#555879",
              }}
            >
              {moment(item.employeeAvailability.endTime, "HH:mm:ss").format(
                "HH:mm"
              )}
            </Text>
          </View>
        </View>
      </View>

      <View
        style={{
          display: "flex",
          flexDirection: "row",
          flex: 1,
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {renderConfirmationButton(item)}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  item: {
    flex: 1,
    flexDirection: "column",
    gap: 20,
    borderWidth: 1,
    borderColor: "#DDDDDD",
    padding: 12,
    borderRadius: 12,
    width: "100%",
  },
});

export default AppointmentCardItem;
