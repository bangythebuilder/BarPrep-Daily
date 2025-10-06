import React from "react";
import { View, Text, TouchableOpacity, Switch } from "react-native";
import { tracks } from "../../utils/onboarding/constants";

export default function TracksStep({ selectedTracks, handleTrackToggle }) {
  return (
    <View style={{ paddingHorizontal: 20 }}>
      <Text
        style={{
          fontSize: 24,
          fontWeight: "700",
          color: "#1F2937",
          textAlign: "center",
          marginBottom: 8,
        }}
      >
        Choose Your Subjects
      </Text>

      <Text
        style={{
          fontSize: 16,
          color: "#6B7280",
          textAlign: "center",
          lineHeight: 22,
          marginBottom: 32,
        }}
      >
        Select the legal subjects you want to study. You can change this anytime
        in settings.
      </Text>

      <View
        style={{
          backgroundColor: "#FFFFFF",
          borderRadius: 16,
          borderWidth: 1,
          borderColor: "#E5E7EB",
        }}
      >
        {tracks.map((track, index) => (
          <TouchableOpacity
            key={track}
            onPress={() => handleTrackToggle(track)}
            style={{
              flexDirection: "row",
              alignItems: "center",
              padding: 16,
              borderBottomWidth: index === tracks.length - 1 ? 0 : 1,
              borderBottomColor: "#F3F4F6",
            }}
          >
            <Text
              style={{
                flex: 1,
                fontSize: 16,
                fontWeight: "500",
                color: "#1F2937",
              }}
            >
              {track}
            </Text>

            <Switch
              value={selectedTracks.includes(track)}
              onValueChange={() => handleTrackToggle(track)}
              trackColor={{ false: "#F3F4F6", true: "#3B82F6" }}
              thumbColor={
                selectedTracks.includes(track) ? "#FFFFFF" : "#FFFFFF"
              }
            />
          </TouchableOpacity>
        ))}
      </View>

      <Text
        style={{
          fontSize: 14,
          color: "#6B7280",
          textAlign: "center",
          marginTop: 16,
        }}
      >
        {selectedTracks.length} subject{selectedTracks.length !== 1 ? "s" : ""}{" "}
        selected • You can change this anytime in settings
      </Text>
    </View>
  );
}
