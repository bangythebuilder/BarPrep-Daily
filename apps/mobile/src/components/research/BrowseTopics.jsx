import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { ChevronRight, Scale } from "lucide-react-native";
import { tracks } from "@/utils/research/useResearch";

export default function BrowseTopics({ searchByTopic }) {
  return (
    <View
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 20,
        marginBottom: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 3,
      }}
    >
      <Text
        style={{
          fontSize: 16,
          fontWeight: "600",
          color: "#1E293B",
          marginBottom: 16,
        }}
      >
        Browse by Topic
      </Text>
      <View style={{ gap: 12 }}>
        {tracks.map((track) => (
          <TouchableOpacity
            key={track}
            onPress={() => searchByTopic(track)}
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              paddingVertical: 12,
              paddingHorizontal: 16,
              backgroundColor: "#F8FAFC",
              borderRadius: 12,
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <View
                style={{
                  backgroundColor: "#EEF2FF",
                  padding: 8,
                  borderRadius: 8,
                  marginRight: 12,
                }}
              >
                <Scale color="#4F46E5" size={16} />
              </View>
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "500",
                  color: "#1E293B",
                }}
              >
                {track}
              </Text>
            </View>
            <ChevronRight color="#94A3B8" size={16} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}
