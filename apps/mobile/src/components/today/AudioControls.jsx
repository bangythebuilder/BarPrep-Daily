import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Volume2, VolumeX, Mic, MicOff } from "lucide-react-native";

export default function AudioControls({
  todayRule,
  isPlaying,
  playText,
  isRecording,
  startRecording,
  stopRecording,
}) {
  const handlePlayAudio = () => {
    const textToSpeak = `Today's ${todayRule.track} rule: ${todayRule.title}. ${todayRule.rule_text}`;
    playText(textToSpeak);
  };

  return (
    <View
      style={{
        flexDirection: "row",
        gap: 12,
        marginBottom: 20,
      }}
    >
      <TouchableOpacity
        onPress={handlePlayAudio}
        style={{
          flex: 1,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: isPlaying ? "#EF4444" : "#3B82F6",
          paddingVertical: 12,
          paddingHorizontal: 16,
          borderRadius: 12,
        }}
      >
        {isPlaying ? (
          <VolumeX color="#FFFFFF" size={18} />
        ) : (
          <Volume2 color="#FFFFFF" size={18} />
        )}
        <Text
          style={{
            color: "#FFFFFF",
            fontSize: 14,
            fontWeight: "600",
            marginLeft: 8,
          }}
        >
          {isPlaying ? "Stop" : "Listen"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={isRecording ? stopRecording : startRecording}
        style={{
          flex: 1,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: isRecording ? "#EF4444" : "#10B981",
          paddingVertical: 12,
          paddingHorizontal: 16,
          borderRadius: 12,
        }}
      >
        {isRecording ? (
          <MicOff color="#FFFFFF" size={18} />
        ) : (
          <Mic color="#FFFFFF" size={18} />
        )}
        <Text
          style={{
            color: "#FFFFFF",
            fontSize: 14,
            fontWeight: "600",
            marginLeft: 8,
          }}
        >
          {isRecording ? "Stop" : "Note"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
