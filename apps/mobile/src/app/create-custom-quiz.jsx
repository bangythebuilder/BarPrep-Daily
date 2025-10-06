import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  Switch,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import {
  ArrowLeft,
  Play,
  Shuffle,
  Target,
  BookOpen,
  Settings,
  CheckSquare,
  Users,
} from "lucide-react-native";
import { Picker } from "@react-native-picker/picker";
import { useAuth } from "@/utils/auth/useAuth";

export default function CreateCustomQuizScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { isAuthenticated } = useAuth();

  const [quizConfig, setQuizConfig] = useState({
    tracks: [],
    difficulty_levels: ["medium"],
    include_custom_rules: true,
    include_official_rules: true,
    question_count: 10,
    custom_rule_ids: [],
    rule_ids: [],
  });

  const [availableCustomRules, setAvailableCustomRules] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const tracks = [
    "Evidence",
    "Contracts",
    "Torts",
    "Criminal Law",
    "Property",
    "Constitutional Law",
    "Civil Procedure",
    "Professional Responsibility",
    "Custom",
  ];

  const difficultyLevels = [
    { value: "easy", label: "Easy" },
    { value: "medium", label: "Medium" },
    { value: "hard", label: "Hard" },
  ];

  const questionCounts = [5, 10, 15, 20, 25, 30, 40, 50];

  useEffect(() => {
    if (isAuthenticated) {
      fetchCustomRules();
    }
  }, [isAuthenticated]);

  const fetchCustomRules = async () => {
    try {
      const response = await fetch("/api/custom-rules");
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success) {
        setAvailableCustomRules(result.data);
      }
    } catch (error) {
      console.error("Error fetching custom rules:", error);
    }
  };

  const handleTrackToggle = (track) => {
    setQuizConfig((prev) => ({
      ...prev,
      tracks: prev.tracks.includes(track)
        ? prev.tracks.filter((t) => t !== track)
        : [...prev.tracks, track],
    }));
  };

  const handleDifficultyToggle = (difficulty) => {
    setQuizConfig((prev) => ({
      ...prev,
      difficulty_levels: prev.difficulty_levels.includes(difficulty)
        ? prev.difficulty_levels.filter((d) => d !== difficulty)
        : [...prev.difficulty_levels, difficulty],
    }));
  };

  const handleStartQuiz = async () => {
    if (!isAuthenticated) {
      Alert.alert(
        "Authentication Required",
        "Please sign in to create custom quizzes."
      );
      return;
    }

    if (
      !quizConfig.include_custom_rules &&
      !quizConfig.include_official_rules
    ) {
      Alert.alert(
        "Configuration Error",
        "Please select at least one content type (custom rules or official rules)."
      );
      return;
    }

    if (quizConfig.difficulty_levels.length === 0) {
      Alert.alert(
        "Configuration Error",
        "Please select at least one difficulty level."
      );
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/custom-quiz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(quizConfig),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success) {
        // Navigate to quiz screen with the generated quiz data
        router.push({
          pathname: "/quiz",
          params: {
            quizData: JSON.stringify(result.data),
            isCustomQuiz: "true",
          },
        });
      } else {
        throw new Error(result.error || "Failed to create custom quiz");
      }
    } catch (error) {
      console.error("Error creating custom quiz:", error);
      Alert.alert("Error", "Failed to create quiz. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const ConfigSection = ({ title, icon: Icon, children }) => (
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
        <Icon color="#3B82F6" size={20} style={{ marginRight: 8 }} />
        <Text
          style={{
            fontSize: 18,
            fontWeight: "600",
            color: "#1E293B",
          }}
        >
          {title}
        </Text>
      </View>
      {children}
    </View>
  );

  if (!isAuthenticated) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: "#FAFBFC",
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 20,
        }}
      >
        <BookOpen color="#94A3B8" size={48} style={{ marginBottom: 16 }} />
        <Text
          style={{
            fontSize: 18,
            fontWeight: "600",
            color: "#1E293B",
            textAlign: "center",
            marginBottom: 8,
          }}
        >
          Sign In Required
        </Text>
        <Text
          style={{
            fontSize: 14,
            color: "#64748B",
            textAlign: "center",
            lineHeight: 20,
          }}
        >
          Please sign in to create custom quizzes.
        </Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#FAFBFC" }}>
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
              Create Custom Quiz
            </Text>
            <Text style={{ fontSize: 14, color: "#64748B", marginTop: 4 }}>
              Configure your personalized practice test
            </Text>
          </View>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 20,
          paddingBottom: insets.bottom + 20,
        }}
      >
        {/* Content Sources */}
        <ConfigSection title="Content Sources" icon={BookOpen}>
          <View style={{ gap: 16 }}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                paddingVertical: 8,
              }}
            >
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: "500",
                    color: "#1E293B",
                  }}
                >
                  Official Rules
                </Text>
                <Text
                  style={{
                    fontSize: 14,
                    color: "#64748B",
                    marginTop: 2,
                  }}
                >
                  Include standard bar exam rules
                </Text>
              </View>
              <Switch
                value={quizConfig.include_official_rules}
                onValueChange={(value) =>
                  setQuizConfig((prev) => ({
                    ...prev,
                    include_official_rules: value,
                  }))
                }
                trackColor={{ false: "#E2E8F0", true: "#3B82F6" }}
                thumbColor="#FFFFFF"
              />
            </View>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                paddingVertical: 8,
              }}
            >
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: "500",
                    color: "#1E293B",
                  }}
                >
                  My Custom Rules
                </Text>
                <Text
                  style={{
                    fontSize: 14,
                    color: "#64748B",
                    marginTop: 2,
                  }}
                >
                  Include your custom-created rules
                </Text>
              </View>
              <Switch
                value={quizConfig.include_custom_rules}
                onValueChange={(value) =>
                  setQuizConfig((prev) => ({
                    ...prev,
                    include_custom_rules: value,
                  }))
                }
                trackColor={{ false: "#E2E8F0", true: "#10B981" }}
                thumbColor="#FFFFFF"
              />
            </View>
          </View>
        </ConfigSection>

        {/* Quiz Settings */}
        <ConfigSection title="Quiz Settings" icon={Settings}>
          <View style={{ marginBottom: 20 }}>
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: "#1F2937",
                marginBottom: 8,
              }}
            >
              Number of Questions
            </Text>
            <View
              style={{
                backgroundColor: "#F8FAFC",
                borderWidth: 1,
                borderColor: "#E2E8F0",
                borderRadius: 12,
                overflow: "hidden",
              }}
            >
              <Picker
                selectedValue={quizConfig.question_count}
                onValueChange={(value) =>
                  setQuizConfig((prev) => ({ ...prev, question_count: value }))
                }
                style={{
                  height: 50,
                  color: "#1F2937",
                }}
              >
                {questionCounts.map((count) => (
                  <Picker.Item
                    key={count}
                    label={`${count} questions`}
                    value={count}
                  />
                ))}
              </Picker>
            </View>
          </View>
        </ConfigSection>

        {/* Subject Areas */}
        <ConfigSection title="Subject Areas" icon={CheckSquare}>
          <Text
            style={{
              fontSize: 14,
              color: "#64748B",
              marginBottom: 16,
            }}
          >
            Select specific tracks or leave empty to include all tracks
          </Text>
          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            {tracks.map((track) => {
              const isSelected = quizConfig.tracks.includes(track);
              return (
                <TouchableOpacity
                  key={track}
                  onPress={() => handleTrackToggle(track)}
                  style={{
                    backgroundColor: isSelected ? "#3B82F6" : "#F1F5F9",
                    paddingHorizontal: 16,
                    paddingVertical: 8,
                    borderRadius: 20,
                    borderWidth: 2,
                    borderColor: isSelected ? "#3B82F6" : "#E5E7EB",
                  }}
                >
                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: "500",
                      color: isSelected ? "#FFFFFF" : "#64748B",
                    }}
                  >
                    {track}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </ConfigSection>

        {/* Difficulty Levels */}
        <ConfigSection title="Difficulty Levels" icon={Target}>
          <Text
            style={{
              fontSize: 14,
              color: "#64748B",
              marginBottom: 16,
            }}
          >
            Choose the difficulty levels to include in your quiz
          </Text>
          <View
            style={{
              flexDirection: "row",
              gap: 12,
            }}
          >
            {difficultyLevels.map((level) => {
              const isSelected = quizConfig.difficulty_levels.includes(
                level.value
              );
              return (
                <TouchableOpacity
                  key={level.value}
                  onPress={() => handleDifficultyToggle(level.value)}
                  style={{
                    flex: 1,
                    backgroundColor: isSelected ? "#10B981" : "#F1F5F9",
                    paddingVertical: 12,
                    borderRadius: 12,
                    borderWidth: 2,
                    borderColor: isSelected ? "#10B981" : "#E5E7EB",
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: "500",
                      color: isSelected ? "#FFFFFF" : "#64748B",
                    }}
                  >
                    {level.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </ConfigSection>

        {/* Quiz Summary */}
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
            borderLeftWidth: 4,
            borderLeftColor: "#F59E0B",
          }}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: "#1E293B",
              marginBottom: 12,
            }}
          >
            Quiz Summary
          </Text>
          <View style={{ gap: 8 }}>
            <Text style={{ fontSize: 14, color: "#475569" }}>
              • {quizConfig.question_count} questions
            </Text>
            <Text style={{ fontSize: 14, color: "#475569" }}>
              • Difficulty: {quizConfig.difficulty_levels.join(", ")}
            </Text>
            <Text style={{ fontSize: 14, color: "#475569" }}>
              • Content:{" "}
              {[
                quizConfig.include_official_rules && "Official Rules",
                quizConfig.include_custom_rules && "Custom Rules",
              ]
                .filter(Boolean)
                .join(" + ")}
            </Text>
            {quizConfig.tracks.length > 0 && (
              <Text style={{ fontSize: 14, color: "#475569" }}>
                • Tracks: {quizConfig.tracks.join(", ")}
              </Text>
            )}
          </View>
        </View>

        {/* Start Quiz Button */}
        <TouchableOpacity
          onPress={handleStartQuiz}
          disabled={isLoading}
          style={{
            backgroundColor: isLoading ? "#94A3B8" : "#F59E0B",
            paddingVertical: 16,
            borderRadius: 16,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 20,
            shadowColor: "#F59E0B",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 6,
          }}
        >
          <Play
            color="#FFFFFF"
            size={20}
            style={{ marginRight: 12 }}
            fill="#FFFFFF"
          />
          <Text
            style={{
              color: "#FFFFFF",
              fontSize: 18,
              fontWeight: "700",
            }}
          >
            {isLoading ? "Creating Quiz..." : "Start Custom Quiz"}
          </Text>
        </TouchableOpacity>

        {/* Custom Rules Quick Access */}
        {availableCustomRules.length > 0 && (
          <View
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 16,
              padding: 20,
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
                justifyContent: "space-between",
                marginBottom: 12,
              }}
            >
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "600",
                  color: "#1E293B",
                }}
              >
                Your Custom Rules
              </Text>
              <TouchableOpacity
                onPress={() => router.push("/manage-custom-content")}
                style={{
                  backgroundColor: "#EEF2FF",
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  borderRadius: 12,
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: "600",
                    color: "#4F46E5",
                  }}
                >
                  Manage
                </Text>
              </TouchableOpacity>
            </View>

            <Text
              style={{
                fontSize: 14,
                color: "#64748B",
                marginBottom: 12,
              }}
            >
              You have {availableCustomRules.length} custom rule
              {availableCustomRules.length !== 1 ? "s" : ""} available for
              quizzes
            </Text>

            <View style={{ flexDirection: "row", gap: 12 }}>
              <TouchableOpacity
                onPress={() => router.push("/create-custom-rule")}
                style={{
                  flex: 1,
                  backgroundColor: "#10B981",
                  paddingVertical: 12,
                  borderRadius: 12,
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    color: "#FFFFFF",
                    fontSize: 14,
                    fontWeight: "600",
                  }}
                >
                  Create New Rule
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}