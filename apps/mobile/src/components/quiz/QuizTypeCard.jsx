import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Crown } from "lucide-react-native";

export default function QuizTypeCard({
  icon,
  title,
  subtitle,
  description,
  tags,
  onPress,
  isPremiumFeature = false,
  isPremiumUser = false,
  borderColor,
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: 24,
        padding: 24,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 6,
        borderWidth: isPremiumFeature ? 2 : 0,
        borderColor: isPremiumFeature
          ? isPremiumUser
            ? borderColor
            : "#E2E8F0"
          : "transparent",
        opacity: isPremiumFeature && !isPremiumUser ? 0.8 : 1,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        {icon}
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Text
              style={{
                fontSize: 18,
                fontWeight: "700",
                color: "#1E293B",
                marginBottom: 4,
                marginRight: isPremiumFeature && !isPremiumUser ? 8 : 0,
              }}
            >
              {title}
            </Text>
            {isPremiumFeature && !isPremiumUser && (
              <Crown color="#F59E0B" size={16} />
            )}
          </View>
          <Text style={{ fontSize: 14, color: "#64748B" }}>{subtitle}</Text>
        </View>
      </View>
      <Text
        style={{
          fontSize: 14,
          color: "#475569",
          lineHeight: 20,
          marginBottom: 16,
        }}
      >
        {description}
      </Text>
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        {tags.map((tag, index) => (
          <View
            key={index}
            style={{
              backgroundColor: tag.bgColor,
              paddingHorizontal: 8,
              paddingVertical: 4,
              borderRadius: 8,
              marginRight: 12,
            }}
          >
            <Text
              style={{
                fontSize: 12,
                fontWeight: "600",
                color: tag.textColor,
              }}
            >
              {tag.text}
            </Text>
          </View>
        ))}
      </View>
    </TouchableOpacity>
  );
}
