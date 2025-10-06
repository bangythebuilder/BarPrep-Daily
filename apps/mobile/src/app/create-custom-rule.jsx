import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import {
  ArrowLeft,
  Check,
  Info,
  ChevronDown,
  Save,
  BookOpen,
  Edit3,
} from "lucide-react-native";
import { Picker } from "@react-native-picker/picker";
import KeyboardAvoidingAnimatedView from "@/components/KeyboardAvoidingAnimatedView";
import { useAuth } from "@/utils/auth/useAuth";

export default function CreateCustomRuleScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { isAuthenticated } = useAuth();

  const [ruleData, setRuleData] = useState({
    track: "",
    title: "",
    rule_text: "",
    applies_example: "",
    does_not_apply_example: "",
    question: "",
    option_a: "",
    option_b: "",
    option_c: "",
    option_d: "",
    correct_answer: 0,
    rationale: "",
    difficulty_level: "medium",
    is_public: false,
    tags: [],
  });

  const [isLoading, setIsLoading] = useState(false);
  const [showDifficultyPicker, setShowDifficultyPicker] = useState(false);
  const [showTrackPicker, setShowTrackPicker] = useState(false);

  const tracks = [
    "Evidence",
    "Contracts",
    "Torts",
    "Criminal Law",
    "Property",
    "Constitutional Law",
    "Civil Procedure",
    "Professional Responsibility",
    "MEE Mini",
    "Custom",
  ];

  const difficultyLevels = [
    { value: "easy", label: "Easy" },
    { value: "medium", label: "Medium" },
    { value: "hard", label: "Hard" },
  ];

  const handleSave = async () => {
    if (!isAuthenticated) {
      Alert.alert(
        "Authentication Required",
        "Please sign in to create custom rules.",
      );
      return;
    }

    // Validate required fields
    const requiredFields = [
      "track",
      "title",
      "rule_text",
      "applies_example",
      "does_not_apply_example",
      "question",
      "option_a",
      "option_b",
      "option_c",
      "option_d",
      "rationale",
    ];

    for (const field of requiredFields) {
      if (!ruleData[field].trim()) {
        Alert.alert(
          "Missing Information",
          `Please fill in the ${field.replace(/_/g, " ")} field.`,
        );
        return;
      }
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/custom-rules", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(ruleData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success) {
        Alert.alert(
          "Success!",
          "Your custom rule has been created successfully.",
          [
            {
              text: "Create Another",
              onPress: () => {
                setRuleData({
                  track: ruleData.track,
                  title: "",
                  rule_text: "",
                  applies_example: "",
                  does_not_apply_example: "",
                  question: "",
                  option_a: "",
                  option_b: "",
                  option_c: "",
                  option_d: "",
                  correct_answer: 0,
                  rationale: "",
                  difficulty_level: "medium",
                  is_public: false,
                  tags: [],
                });
              },
            },
            {
              text: "Done",
              onPress: () => router.back(),
              style: "cancel",
            },
          ],
        );
      } else {
        throw new Error(result.error || "Failed to create custom rule");
      }
    } catch (error) {
      console.error("Error creating custom rule:", error);
      Alert.alert("Error", "Failed to create custom rule. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const updateRuleData = (field, value) => {
    setRuleData((prev) => ({ ...prev, [field]: value }));
  };

  const InputField = ({
    label,
    value,
    onChangeText,
    placeholder,
    multiline = false,
    numberOfLines = 1,
    required = false,
  }) => (
    <View style={{ marginBottom: 20 }}>
      <Text
        style={{
          fontSize: 16,
          fontWeight: "600",
          color: "#1F2937",
          marginBottom: 8,
        }}
      >
        {label}
        {required && <Text style={{ color: "#EF4444" }}> *</Text>}
      </Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        multiline={multiline}
        numberOfLines={numberOfLines}
        style={{
          backgroundColor: "#FFFFFF",
          borderWidth: 2,
          borderColor: value ? "#3B82F6" : "#E5E7EB",
          borderRadius: 12,
          padding: 16,
          fontSize: 16,
          color: "#1F2937",
          textAlignVertical: multiline ? "top" : "center",
          minHeight: multiline ? 80 : 50,
        }}
      />
    </View>
  );

  const PickerField = ({
    label,
    value,
    onValueChange,
    items,
    required = false,
  }) => (
    <View style={{ marginBottom: 20 }}>
      <Text
        style={{
          fontSize: 16,
          fontWeight: "600",
          color: "#1F2937",
          marginBottom: 8,
        }}
      >
        {label}
        {required && <Text style={{ color: "#EF4444" }}> *</Text>}
      </Text>
      <View
        style={{
          backgroundColor: "#FFFFFF",
          borderWidth: 2,
          borderColor: value ? "#3B82F6" : "#E5E7EB",
          borderRadius: 12,
          overflow: "hidden",
        }}
      >
        <Picker
          selectedValue={value}
          onValueChange={onValueChange}
          style={{
            height: 50,
            color: "#1F2937",
          }}
        >
          <Picker.Item label={`Select ${label.toLowerCase()}...`} value="" />
          {items.map((item) => (
            <Picker.Item
              key={typeof item === "string" ? item : item.value}
              label={typeof item === "string" ? item : item.label}
              value={typeof item === "string" ? item : item.value}
            />
          ))}
        </Picker>
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingAnimatedView
      style={{ flex: 1, backgroundColor: "#FAFBFC" }}
    >
      <StatusBar style="dark" />

      {/* Header */}
      <View
        style={{
          paddingTop: insets.top + 20,
          paddingHorizontal: 20,
          paddingBottom: 20,
          backgroundColor: "#FFFFFF",
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 5,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              backgroundColor: "#F1F5F9",
              padding: 10,
              borderRadius: 12,
              marginRight: 16,
            }}
          >
            <ArrowLeft color="#64748B" size={20} />
          </TouchableOpacity>

          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontSize: 24,
                fontWeight: "700",
                color: "#1E293B",
              }}
            >
              Create Custom Rule
            </Text>
            <Text style={{ fontSize: 14, color: "#64748B", marginTop: 4 }}>
              Write your own legal rule and practice question
            </Text>
          </View>

          <TouchableOpacity
            onPress={handleSave}
            disabled={isLoading}
            style={{
              backgroundColor: isLoading ? "#94A3B8" : "#10B981",
              paddingHorizontal: 16,
              paddingVertical: 8,
              borderRadius: 12,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <Save color="#FFFFFF" size={16} style={{ marginRight: 6 }} />
            <Text style={{ color: "#FFFFFF", fontSize: 14, fontWeight: "600" }}>
              {isLoading ? "Saving..." : "Save"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 20,
          paddingBottom: insets.bottom + 20,
        }}
        keyboardShouldPersistTaps="handled"
      >
        {/* Basic Info */}
        <View
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 16,
            padding: 20,
            marginBottom: 20,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 8,
            elevation: 3,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <BookOpen color="#3B82F6" size={20} style={{ marginRight: 8 }} />
            <Text
              style={{
                fontSize: 18,
                fontWeight: "600",
                color: "#1E293B",
              }}
            >
              Basic Information
            </Text>
          </View>

          <PickerField
            label="Track"
            value={ruleData.track}
            onValueChange={(value) => updateRuleData("track", value)}
            items={tracks}
            required
          />

          <InputField
            label="Rule Title"
            value={ruleData.title}
            onChangeText={(text) => updateRuleData("title", text)}
            placeholder="e.g., Hearsay Exception - Present Sense Impression"
            required
          />

          <InputField
            label="Rule Text"
            value={ruleData.rule_text}
            onChangeText={(text) => updateRuleData("rule_text", text)}
            placeholder="Write the complete legal rule here..."
            multiline
            numberOfLines={4}
            required
          />

          <PickerField
            label="Difficulty Level"
            value={ruleData.difficulty_level}
            onValueChange={(value) => updateRuleData("difficulty_level", value)}
            items={difficultyLevels}
          />
        </View>

        {/* Examples */}
        <View
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 16,
            padding: 20,
            marginBottom: 20,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 8,
            elevation: 3,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <Info color="#10B981" size={20} style={{ marginRight: 8 }} />
            <Text
              style={{
                fontSize: 18,
                fontWeight: "600",
                color: "#1E293B",
              }}
            >
              Examples
            </Text>
          </View>

          <InputField
            label="Applies Example"
            value={ruleData.applies_example}
            onChangeText={(text) => updateRuleData("applies_example", text)}
            placeholder="Provide an example where this rule applies..."
            multiline
            numberOfLines={3}
            required
          />

          <InputField
            label="Does Not Apply Example"
            value={ruleData.does_not_apply_example}
            onChangeText={(text) =>
              updateRuleData("does_not_apply_example", text)
            }
            placeholder="Provide an example where this rule does NOT apply..."
            multiline
            numberOfLines={3}
            required
          />
        </View>

        {/* Practice Question */}
        <View
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 16,
            padding: 20,
            marginBottom: 20,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 8,
            elevation: 3,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <Edit3 color="#F59E0B" size={20} style={{ marginRight: 8 }} />
            <Text
              style={{
                fontSize: 18,
                fontWeight: "600",
                color: "#1E293B",
              }}
            >
              Practice Question
            </Text>
          </View>

          <InputField
            label="Question"
            value={ruleData.question}
            onChangeText={(text) => updateRuleData("question", text)}
            placeholder="Write your practice question here..."
            multiline
            numberOfLines={3}
            required
          />

          <InputField
            label="Option A"
            value={ruleData.option_a}
            onChangeText={(text) => updateRuleData("option_a", text)}
            placeholder="First answer choice..."
            required
          />

          <InputField
            label="Option B"
            value={ruleData.option_b}
            onChangeText={(text) => updateRuleData("option_b", text)}
            placeholder="Second answer choice..."
            required
          />

          <InputField
            label="Option C"
            value={ruleData.option_c}
            onChangeText={(text) => updateRuleData("option_c", text)}
            placeholder="Third answer choice..."
            required
          />

          <InputField
            label="Option D"
            value={ruleData.option_d}
            onChangeText={(text) => updateRuleData("option_d", text)}
            placeholder="Fourth answer choice..."
            required
          />

          <View style={{ marginBottom: 20 }}>
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: "#1F2937",
                marginBottom: 8,
              }}
            >
              Correct Answer <Text style={{ color: "#EF4444" }}>*</Text>
            </Text>
            <View
              style={{
                flexDirection: "row",
                gap: 12,
              }}
            >
              {["A", "B", "C", "D"].map((letter, index) => (
                <TouchableOpacity
                  key={letter}
                  onPress={() => updateRuleData("correct_answer", index)}
                  style={{
                    flex: 1,
                    backgroundColor:
                      ruleData.correct_answer === index ? "#10B981" : "#FFFFFF",
                    borderWidth: 2,
                    borderColor:
                      ruleData.correct_answer === index ? "#10B981" : "#E5E7EB",
                    borderRadius: 12,
                    paddingVertical: 12,
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: "600",
                      color:
                        ruleData.correct_answer === index
                          ? "#FFFFFF"
                          : "#64748B",
                    }}
                  >
                    {letter}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <InputField
            label="Rationale"
            value={ruleData.rationale}
            onChangeText={(text) => updateRuleData("rationale", text)}
            placeholder="Explain why the correct answer is correct..."
            multiline
            numberOfLines={3}
            required
          />
        </View>

        {/* Sharing Options */}
        <View
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 16,
            padding: 20,
            marginBottom: 20,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 8,
            elevation: 3,
          }}
        >
          <TouchableOpacity
            onPress={() => updateRuleData("is_public", !ruleData.is_public)}
            style={{
              flexDirection: "row",
              alignItems: "center",
              padding: 16,
              backgroundColor: "#F8FAFC",
              borderRadius: 12,
              borderWidth: 2,
              borderColor: ruleData.is_public ? "#10B981" : "#E5E7EB",
            }}
          >
            <View
              style={{
                width: 24,
                height: 24,
                borderRadius: 12,
                borderWidth: 2,
                borderColor: ruleData.is_public ? "#10B981" : "#D1D5DB",
                backgroundColor: ruleData.is_public ? "#10B981" : "#FFFFFF",
                alignItems: "center",
                justifyContent: "center",
                marginRight: 12,
              }}
            >
              {ruleData.is_public && (
                <Check color="#FFFFFF" size={16} strokeWidth={3} />
              )}
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "600",
                  color: "#1F2937",
                }}
              >
                Share with Community
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: "#64748B",
                  marginTop: 4,
                }}
              >
                Allow other users to study from this rule
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingAnimatedView>
  );
}
