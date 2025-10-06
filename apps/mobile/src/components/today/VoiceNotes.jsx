import React from "react";
import { View, Text } from "react-native";
import { Mic } from "lucide-react-native";

export default function VoiceNotes({ voiceNotes }) {
  if (voiceNotes.length === 0) {
    return null;
  }

  return (
    <View
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: 24,
        padding: 20,
        marginBottom: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 6,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <View
          style={{
            backgroundColor: "#DBEAFE",
            padding: 8,
            borderRadius: 12,
            marginRight: 12,
          }}
        >
          <Mic color="#3B82F6" size={18} />
        </View>
        <Text
          style={{
            fontSize: 16,
            fontWeight: "600",
            color: "#1E293B",
          }}
        >
          Recent Voice Notes
        </Text>
      </View>

      {voiceNotes
        .slice(-3)
        .reverse()
        .map((note) => (
          <View
            key={note.id}
            style={{
              padding: 12,
              backgroundColor: "#F8FAFC",
              borderRadius: 12,
              marginBottom: 8,
            }}
          >
            <Text
              style={{
                fontSize: 13,
                color: "#475569",
                lineHeight: 18,
                marginBottom: 4,
              }}
            >
              "{note.text}"
            </Text>
            <Text
              style={{
                fontSize: 11,
                color: "#94A3B8",
              }}
            >
              {new Date(note.timestamp).toLocaleString()}
            </Text>
          </View>
        ))}
    </View>
  );
}
