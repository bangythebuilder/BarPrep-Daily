import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Trophy, RotateCcw } from "lucide-react-native";

export default function SessionComplete({
  sessionStats,
  timeSpent,
  formatTime,
  restartSession,
  resetToModeSelection,
}) {
  const accuracy =
    sessionStats.total > 0
      ? Math.round((sessionStats.correct / sessionStats.total) * 100)
      : 0;

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 20, backgroundColor: "#FAFBFC" }}>
        <View
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 24,
            padding: 32,
            width: "100%",
            alignItems: "center",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation: 5,
          }}
        >
          <Trophy size={64} color="#10B981" />
          <Text
            style={{
              fontSize: 24,
              fontWeight: "700",
              color: "#1F2937",
              marginTop: 16,
              textAlign: "center",
            }}
          >
            Session Complete!
          </Text>
          <View style={{ marginTop: 24, width: "100%" }}>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginBottom: 16,
              }}
            >
              <Text style={{ fontSize: 16, color: "#6B7280" }}>Accuracy</Text>
              <Text style={{ fontSize: 16, fontWeight: "600", color: "#1F2937" }}>
                {accuracy}%
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginBottom: 16,
              }}
            >
              <Text style={{ fontSize: 16, color: "#6B7280" }}>Correct</Text>
              <Text style={{ fontSize: 16, fontWeight: "600", color: "#10B981" }}>
                {sessionStats.correct}
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginBottom: 16,
              }}
            >
              <Text style={{ fontSize: 16, color: "#6B7280" }}>Incorrect</Text>
              <Text style={{ fontSize: 16, fontWeight: "600", color: "#EF4444" }}>
                {sessionStats.incorrect}
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginBottom: 24,
              }}
            >
              <Text style={{ fontSize: 16, color: "#6B7280" }}>Time</Text>
              <Text style={{ fontSize: 16, fontWeight: "600", color: "#1F2937" }}>
                {formatTime(timeSpent)}
              </Text>
            </View>
          </View>
          <View style={{ flexDirection: "row", gap: 12, width: "100%" }}>
            <TouchableOpacity
              onPress={restartSession}
              style={{
                flex: 1,
                backgroundColor: "#F3F4F6",
                borderRadius: 12,
                padding: 16,
                alignItems: "center",
              }}
            >
              <RotateCcw size={18} color="#6B7280" />
              <Text style={{ color: "#6B7280", fontSize: 14, marginTop: 4 }}>Retry</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={resetToModeSelection}
              style={{
                flex: 2,
                backgroundColor: "#3B82F6",
                borderRadius: 12,
                padding: 16,
                alignItems: "center",
              }}
            >
              <Text style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "600" }}>
                New Session
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
  );
}
