import ScrollContainer from "@/components/containers/ScrollContainer";
import { useAdminAppointmentCountQuery } from "@/hooks/admin/useAdminAppointmentCountQuery";
import { useAdminUserCountQuery } from "@/hooks/admin/useAdminUserCountQuery";
import { useEvent } from "expo";
import { useVideoPlayer, VideoView } from "expo-video";
import moment from "moment";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface ActivityItem {
  id: number;
  text: string;
}

const activities: ActivityItem[] = [
  { id: 1, text: "🔔 New user registered" },
  { id: 2, text: "🛒 12 new orders" },
  { id: 3, text: "💬 3 new comments" },
  { id: 4, text: "⚠️ Application error" },
];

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
      <Text style={styles.title}>Yönetim</Text>

      {/* Stats Section */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Toplam Rezervasyon</Text>
        <Text style={styles.cardValue}>{appointmentCount}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Kullanıcı sayısı</Text>
        <Text style={styles.cardValue}>{userCount} </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Orders</Text>
        <Text style={styles.cardValue}>450</Text>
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
      <Text style={styles.sectionTitle}>Recent Activities</Text>

      {activities.map((item) => (
        <View key={item.id} style={styles.activityCard}>
          <Text>{item.text}</Text>
        </View>
      ))}
    </ScrollContainer>
  );
};

export default DashboardScreen;

const styles = StyleSheet.create({
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 10,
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
