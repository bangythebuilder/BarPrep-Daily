import React from "react";
import { View, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import { Settings } from "lucide-react-native";
import LexMascot from "@/components/LexMascot";

export default function ResearchHeader({ getLexLevel, getLexMood }) {
  const navigateToSettings = () => {
    router.push("/settings");
  };

  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 24,
        paddingHorizontal: 4,
      }}
    >
      <TouchableOpacity onPress={() => router.push("/account")}>
        <LexMascot
          level={getLexLevel()}
          mood={getLexMood()}
          size={32}
          showTitle={false}
        />
      </TouchableOpacity>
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
