import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { ArrowLeft, CheckCircle } from "lucide-react-native";

export default function MBESubjectSelection({
  subjects,
  selectedSubjects,
  difficulty,
  setDifficulty,
  handleSubjectToggle,
  startMBESession,
  resetToModeSelection,
}) {
  return (
    <View style={{ flex: 1, backgroundColor: "#FAFBFC" }}>
      <View
        style={{ flexDirection: "row", alignItems: "center", padding: 20 }}
      >
        <TouchableOpacity onPress={resetToModeSelection}>
          <ArrowLeft size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text
          style={{
            fontSize: 20,
            fontWeight: "700",
            color: "#1F2937",
            marginLeft: 16,
          }}
        >
          Select MBE Subjects
        </Text>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
        <Text
          style={{
            fontSize: 16,
            color: "#6B7280",
            marginBottom: 24,
            textAlign: "center",
          }}
        >
          Choose which subjects to include in your MBE practice session
        </Text>

        <View style={{ marginBottom: 32 }}>
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: "#1F2937",
              marginBottom: 12,
            }}
          >
            Difficulty Level
          </Text>
          <View style={{ flexDirection: "row", gap: 12 }}>
            {["easy", "medium", "hard"].map((level) => (
              <TouchableOpacity
                key={level}
                onPress={() => setDifficulty(level)}
                style={{
                  flex: 1,
                  paddingVertical: 12,
                  paddingHorizontal: 16,
                  borderRadius: 12,
                  backgroundColor:
                    difficulty === level ? "#3B82F6" : "#FFFFFF",
                  borderWidth: 1,
                  borderColor: difficulty === level ? "#3B82F6" : "#E5E7EB",
                }}
              >
                <Text
                  style={{
                    textAlign: "center",
                    fontSize: 14,
                    fontWeight: "600",
                    color: difficulty === level ? "#FFFFFF" : "#6B7280",
                    textTransform: "capitalize",
                  }}
                >
                  {level}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <Text
          style={{
            fontSize: 16,
            fontWeight: "600",
            color: "#1F2937",
            marginBottom: 12,
          }}
        >
          Subjects
        </Text>
        <View style={{ gap: 12, marginBottom: 32 }}>
          {subjects.map((subject) => (
            <TouchableOpacity
              key={subject}
              onPress={() => handleSubjectToggle(subject)}
              style={{
                flexDirection: "row",
                alignItems: "center",
                padding: 16,
                backgroundColor: "#FFFFFF",
                borderRadius: 12,
                borderWidth: 2,
                borderColor: selectedSubjects.includes(subject)
                  ? "#3B82F6"
                  : "#F3F4F6",
              }}
            >
              <View
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 10,
                  borderWidth: 2,
                  borderColor: selectedSubjects.includes(subject)
                    ? "#3B82F6"
                    : "#D1D5DB",
                  backgroundColor: selectedSubjects.includes(subject)
                    ? "#3B82F6"
                    : "transparent",
                  marginRight: 12,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {selectedSubjects.includes(subject) && (
                  <CheckCircle size={12} color="#FFFFFF" />
                )}
              </View>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "500",
                  color: selectedSubjects.includes(subject)
                    ? "#3B82F6"
                    : "#1F2937",
                }}
              >
                {subject}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          onPress={startMBESession}
          disabled={selectedSubjects.length === 0}
          style={{
            backgroundColor:
              selectedSubjects.length > 0 ? "#3B82F6" : "#9CA3AF",
            borderRadius: 12,
            padding: 16,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "600" }}>
            Start Practice Session ({selectedSubjects.length} subject
            {selectedSubjects.length !== 1 ? "s" : ""})
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
