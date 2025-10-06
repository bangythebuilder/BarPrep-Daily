import React from "react";
import { View, Text, TouchableOpacity, Switch, ScrollView } from "react-native";
import { notificationTimes } from "../../utils/onboarding/constants";

export default function NotificationsStep({
  notificationsEnabled,
  setNotificationsEnabled,
  notificationTime,
  setNotificationTime,
}) {
  return (
    <View style={{ paddingHorizontal: 20 }}>
      <Text
        style={{
          fontSize: 18,
          color: "#6B7280",
          textAlign: "center",
          marginBottom: 32,
          lineHeight: 24,
        }}
      >
        Get notified when your daily rule updates on your home screen widget.
        This is also when your study streak resets if you haven't completed
        today's rule.
      </Text>

      <View
        style={{
          backgroundColor: "#FFFFFF",
          borderRadius: 16,
          padding: 20,
          marginBottom: 24,
          borderWidth: 1,
          borderColor: "#E5E7EB",
        }}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <View>
            <Text style={{ fontSize: 16, fontWeight: "600", color: "#1F2937" }}>
              Daily Notifications
            </Text>
            <Text style={{ fontSize: 14, color: "#6B7280", marginTop: 2 }}>
              Widget updates & study reminders
            </Text>
          </View>

          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            trackColor={{ false: "#F3F4F6", true: "#3B82F6" }}
            thumbColor={notificationsEnabled ? "#FFFFFF" : "#FFFFFF"}
          />
        </View>

        {notificationsEnabled && (
          <View>
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: "#1F2937",
                marginBottom: 12,
              }}
            >
              Widget Reset Time
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: "#6B7280",
                marginBottom: 16,
                lineHeight: 20,
              }}
            >
              Your home screen widget will show a new legal rule each day at
              this time
            </Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingRight: 20 }}
            >
              {notificationTimes.map((time) => (
                <TouchableOpacity
                  key={time}
                  onPress={() => setNotificationTime(time)}
                  style={{
                    backgroundColor:
                      notificationTime === time ? "#3B82F6" : "#F9FAFB",
                    paddingHorizontal: 16,
                    paddingVertical: 8,
                    borderRadius: 20,
                    marginRight: 12,
                    borderWidth: 1,
                    borderColor:
                      notificationTime === time ? "#3B82F6" : "#E5E7EB",
                  }}
                >
                  <Text
                    style={{
                      color: notificationTime === time ? "#FFFFFF" : "#6B7280",
                      fontSize: 14,
                      fontWeight: "500",
                    }}
                  >
                    {time}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}
      </View>
    </View>
  );
}
