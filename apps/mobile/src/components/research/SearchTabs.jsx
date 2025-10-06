import React from "react";
import { View, TouchableOpacity, Text } from "react-native";
import { BookOpen, Gavel, FileText } from "lucide-react-native";

const tabs = [
  { name: "rules", label: "Rules", Icon: BookOpen },
  { name: "cases", label: "Cases", Icon: Gavel },
  { name: "books", label: "Books", Icon: FileText },
];

export default function SearchTabs({ activeTab, setActiveTab }) {
  return (
    <View style={{ flexDirection: "row", gap: 8 }}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab.name}
          onPress={() => setActiveTab(tab.name)}
          style={{
            flex: 1,
            backgroundColor: activeTab === tab.name ? "#EEF2FF" : "#F8FAFC",
            paddingVertical: 8,
            paddingHorizontal: 12,
            borderRadius: 8,
            alignItems: "center",
          }}
        >
          <tab.Icon
            color={activeTab === tab.name ? "#4F46E5" : "#64748B"}
            size={16}
            style={{ marginBottom: 4 }}
          />
          <Text
            style={{
              fontSize: 12,
              fontWeight: "600",
              color: activeTab === tab.name ? "#4F46E5" : "#64748B",
            }}
          >
            {tab.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
