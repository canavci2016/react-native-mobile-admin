import ScrollContainer from "@/components/containers/ScrollContainer";
import Header from "@/components/shared/header";
import { useAdminAppointmentCountQuery } from "@/hooks/admin/useAdminAppointmentCountQuery";
import { useAdminUserCountQuery } from "@/hooks/admin/useAdminUserCountQuery";
import { Ionicons } from "@expo/vector-icons";
import { useEvent } from "expo";
import { useRouter } from "expo-router";
import { useVideoPlayer, VideoView } from "expo-video";
import moment from "moment";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

const DashboardScreen: React.FC = () => {
  const [userCount, refetchUserCount] = useAdminUserCountQuery();
  const [appointmentCount, refetchAppointmentCount] =
    useAdminAppointmentCountQuery({
      startDate: moment()
        .subtract(2, "years")
        .startOf("month")
        .format("YYYY-MM-DD"),
      endDate: moment().endOf("month").format("YYYY-MM-DD"),
    });

  const router = useRouter();

  const player = useVideoPlayer(
    {
      uri: "https://multireservation-statics.s3.eu-central-1.amazonaws.com/videos/admin.mp4",
    },
    (player) => {
      player.loop = true;
      player.play();
    }
  );

  const { isPlaying } = useEvent(player, "playingChange", {
    isPlaying: player.playing,
  });

  return (
    <ScrollContainer
      enableRefreshing={true}
      onRefresh={async () => {
        refetchUserCount();
        refetchAppointmentCount();
        return true;
      }}
    >
      {/* Header */}

      <Header />

      <View style={{ width: "100%", alignItems: "center" }}>
        <Text style={styles.title}>Yönetim</Text>
      </View>

      {/* Stats Section */}
      <View style={styles.card}>
        <Pressable onPress={() => router.push("/tabs/reservation")}>
          <Text style={styles.cardTitle}>
            <Ionicons name="cart" size={18} /> Toplam Rezervasyon
          </Text>
          <Text style={styles.cardValue}>{appointmentCount}</Text>
        </Pressable>
      </View>

      <View style={styles.card}>
        <Pressable onPress={() => router.push("/tabs/users")}>
          <Text style={styles.cardTitle}>
            <Ionicons name="person" size={18} /> Kullanıcı sayısı
          </Text>
          <Text style={styles.cardValue}>{userCount} </Text>
        </Pressable>
      </View>

      {/* Video Section */}
      <Text style={styles.sectionTitle}>Uygulama nasıl kullanılır</Text>

      <VideoView
        style={styles.video}
        player={player}
        fullscreenOptions={{ enable: true }}
        allowsPictureInPicture
      />

      {/* Recent Activities */}
    </ScrollContainer>
  );
};

export default DashboardScreen;

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 12,
    color: "#111",
  },
  card: {
    backgroundColor: "#F2F2F7",
    padding: 20,
    borderRadius: 16,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 16,
    opacity: 0.6,
  },
  cardValue: {
    fontSize: 24,
    fontWeight: "600",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginTop: 20,
    marginBottom: 10,
  },
  video: {
    width: "100%",
    height: 200,
    backgroundColor: "#000",
    borderRadius: 14,
  },
  activityCard: {
    backgroundColor: "#F8F8FA",
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 30,
    paddingVertical: 15,
    borderTopWidth: 1,
    borderColor: "#E5E5E5",
  },
});
