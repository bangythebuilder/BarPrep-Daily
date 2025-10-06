import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Flame, Settings } from "lucide-react-native";
import { router } from "expo-router";
import LexMascot from "@/components/LexMascot";

export default function TodayHeader({ streak }) {
  const navigateToSettings = () => {
    router.push("/settings");
  };

  const navigateToAccount = () => {
    router.push("/account");
  };

  const getLexLevel = () => {
    if (streak >= 200) return "chief_justice";
    if (streak >= 100) return "judge";
    if (streak >= 50) return "partner";
    if (streak >= 20) return "associate";
    return "student";
  };

  const getLexMood = () => {
    if (streak >= 7) return "excited";
    if (streak === 0) return "sad";
    return "happy";
  };

  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 20,
        paddingHorizontal: 4,
      }}
    >
      <TouchableOpacity onPress={navigateToAccount}>
        <LexMascot
          level={getLexLevel()}
          mood={getLexMood()}
          size={32}
          showTitle={false}
        />
      </TouchableOpacity>

      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <View
          style={{
            backgroundColor: "#FEF3C7",
            padding: 8,
            borderRadius: 12,
            marginRight: 12,
          }}
        >
          <Flame color="#F59E0B" size={20} />
        </View>
        <Text
          style={{
            fontSize: 18,
            fontWeight: "700",
            color: "#1E293B",
          }}
        >
          Day {streak}
        </Text>
      </View>

      <TouchableOpacity
        onPress={navigateToSettings}
        style={{
          backgroundColor: "#F1F5F9",
          padding: 10,
          borderRadius: 12,
        }}
      >
        <Settings color="#64748B" size={20} />
      </TouchableOpacity>
    </View>
  );
}
