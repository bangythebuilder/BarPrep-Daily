import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Filter } from "lucide-react-native";
import { tracks } from "@/utils/research/useResearch";

export default function TopicFilters({ selectedTracks, toggleTrackFilter }) {
  const [showFilters, setShowFilters] = useState(false);

  return (
    <View
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 16,
        marginBottom: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 3,
      }}
    >
      <TouchableOpacity
        onPress={() => setShowFilters(!showFilters)}
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: showFilters ? 16 : 0,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Filter color="#64748B" size={16} style={{ marginRight: 8 }} />
          <Text style={{ fontSize: 14, fontWeight: "600", color: "#1E293B" }}>
            Filter by Topics
          </Text>
        </View>
        <Text style={{ fontSize: 12, color: "#64748B" }}>
          {selectedTracks.length} selected
        </Text>
      </TouchableOpacity>

      {showFilters && (
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
          {tracks.map((track) => (
            <TouchableOpacity
              key={track}
              onPress={() => toggleTrackFilter(track)}
              style={{
                backgroundColor: selectedTracks.includes(track)
                  ? "#EEF2FF"
                  : "#F8FAFC",
                borderWidth: 1,
                borderColor: selectedTracks.includes(track)
                  ? "#4F46E5"
                  : "#E2E8F0",
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 20,
              }}
            >
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: "500",
                  color: selectedTracks.includes(track)
                    ? "#4F46E5"
                    : "#64748B",
                }}
              >
                {track}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}
