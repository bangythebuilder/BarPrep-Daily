import React, { useState } from "react";
import { View, Text, TouchableOpacity, Alert } from "react-native";
import { CheckCircle, Upload } from "lucide-react-native";
import { careerPaths } from "../../utils/onboarding/constants";
import ImportWizard from "../import/ImportWizard";

export default function CompleteStep({
  selectedTracks,
  careerPath,
  notificationTime,
  jurisdiction,
  onImportComplete,
}) {
  const [showImportWizard, setShowImportWizard] = useState(false);

  const handleImportComplete = (importData) => {
    setShowImportWizard(false);

    // Show success message
    Alert.alert(
      "Import Successful!",
      `Successfully imported ${importData.imported_count} flashcards. These have been added to your study plan!`,
      [
        {
          text: "Continue",
          onPress: () => onImportComplete?.(importData),
        },
      ],
    );
  };

  return (
    <View style={{ alignItems: "center", paddingHorizontal: 20 }}>
      {/* Success Icon */}
      <View style={{ marginBottom: 32 }}>
        <CheckCircle color="#10B981" size={100} />
      </View>

      <Text
        style={{
          fontSize: 28,
          fontWeight: "700",
          color: "#1F2937",
          textAlign: "center",
          marginBottom: 16,
        }}
      >
        You're All Set!
      </Text>

      <Text
        style={{
          fontSize: 16,
          color: "#6B7280",
          textAlign: "center",
          lineHeight: 22,
          marginBottom: 32,
        }}
      >
        Your personalized bar prep journey starts now. Build your streak and ace
        the bar exam!
      </Text>

      {/* Import Option */}
      <View
        style={{
          backgroundColor: "#EEF2FF",
          borderRadius: 12,
          padding: 16,
          width: "100%",
          borderWidth: 1,
          borderColor: "#C7D2FE",
          marginBottom: 20,
        }}
      >
        <Text
          style={{
            fontSize: 14,
            fontWeight: "600",
            color: "#4F46E5",
            marginBottom: 8,
            textAlign: "center",
          }}
        >
          Have existing flashcards?
        </Text>
        <Text
          style={{
            fontSize: 13,
            color: "#6366F1",
            textAlign: "center",
            marginBottom: 12,
            lineHeight: 18,
          }}
        >
          Import from Quizlet, Anki, StudyBlue, and more to add to your study
          plan!
        </Text>

        <TouchableOpacity
          onPress={() => setShowImportWizard(true)}
          style={{
            backgroundColor: "#4F46E5",
            paddingVertical: 10,
            paddingHorizontal: 16,
            borderRadius: 8,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Upload color="#FFFFFF" size={16} style={{ marginRight: 6 }} />
          <Text
            style={{
              color: "#FFFFFF",
              fontSize: 13,
              fontWeight: "600",
            }}
          >
            Import Flashcards
          </Text>
        </TouchableOpacity>
      </View>

      <View
        style={{
          backgroundColor: "#F0FDF4",
          borderRadius: 12,
          padding: 16,
          width: "100%",
          borderWidth: 1,
          borderColor: "#BBF7D0",
          marginBottom: 20,
        }}
      >
        <Text
          style={{
            fontSize: 14,
            fontWeight: "600",
            color: "#059669",
            marginBottom: 8,
          }}
        >
          Your personalized study plan:
        </Text>
        <Text style={{ fontSize: 14, color: "#059669", lineHeight: 20 }}>
          • Focus on {selectedTracks.length} MBE subjects{"\n"}• Content
          tailored for{" "}
          {careerPaths.find((p) => p.id === careerPath)?.title || "your career"}
          {"\n"}• Daily rules delivered at {notificationTime}
          {"\n"}• {jurisdiction} jurisdiction insights when relevant
        </Text>
      </View>

      <View
        style={{
          backgroundColor: "#FEF3C7",
          borderRadius: 12,
          padding: 16,
          width: "100%",
          borderWidth: 1,
          borderColor: "#FDE68A",
        }}
      >
        <Text
          style={{
            fontSize: 14,
            fontWeight: "600",
            color: "#D97706",
            marginBottom: 8,
          }}
        >
          What happens next:
        </Text>
        <Text style={{ fontSize: 14, color: "#D97706", lineHeight: 20 }}>
          • Your first rule will be delivered tomorrow morning{"\n"}• Tap to
          reveal and take practice questions{"\n"}• Build your streak by
          studying daily
          {"\n"}• Track progress and celebrate wins in your dashboard
        </Text>
      </View>

      {/* Import Wizard Modal */}
      <ImportWizard
        visible={showImportWizard}
        onClose={() => setShowImportWizard(false)}
        onComplete={handleImportComplete}
      />
    </View>
  );
}
