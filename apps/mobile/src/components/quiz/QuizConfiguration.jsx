import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, Switch } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  ArrowLeft,
  Play,
  Settings,
  Target,
  BookOpen,
  CheckSquare,
  Clock,
  Eye,
} from "lucide-react-native";
import CustomDropdown from "./CustomDropdown";

export default function QuizConfiguration({ quizType, onStartQuiz, onBack }) {
  const insets = useSafeAreaInsets();

  const [config, setConfig] = useState({
    questionCount: 10,
    tracks: [],
    difficulty: ["medium"],
    showAnswersImmediately: false,
    timeLimit: false,
    timeLimitMinutes: 30,
    shuffleQuestions: true,
    shuffleAnswers: true,
  });

  const tracks = [
    "Evidence",
    "Contracts",
    "Torts",
    "Criminal Law",
    "Property",
    "Constitutional Law",
    "Civil Procedure",
    "Professional Responsibility",
  ];

  const difficultyLevels = [
    { value: "easy", label: "Easy" },
    { value: "medium", label: "Medium" },
    { value: "hard", label: "Hard" },
  ];

  const questionCountOptions = [
    { value: 5, label: "5 questions" },
    { value: 10, label: "10 questions" },
    { value: 15, label: "15 questions" },
    { value: 20, label: "20 questions" },
    { value: 25, label: "25 questions" },
    { value: 30, label: "30 questions" },
    { value: 50, label: "50 questions" },
  ];

  const timeLimitOptions = [
    { value: 15, label: "15 minutes" },
    { value: 30, label: "30 minutes" },
    { value: 45, label: "45 minutes" },
    { value: 60, label: "60 minutes" },
    { value: 90, label: "90 minutes" },
    { value: 120, label: "120 minutes" },
  ];

  const handleTrackToggle = (track) => {
    setConfig((prev) => ({
      ...prev,
      tracks: prev.tracks.includes(track)
        ? prev.tracks.filter((t) => t !== track)
        : [...prev.tracks, track],
    }));
  };

  const handleDifficultyToggle = (difficulty) => {
    setConfig((prev) => ({
      ...prev,
      difficulty: prev.difficulty.includes(difficulty)
        ? prev.difficulty.filter((d) => d !== difficulty)
        : [...prev.difficulty, difficulty],
    }));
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

  const getQuizTitle = () => {
    switch (quizType) {
      case "rules":
        return "Rules Quiz";
      case "bar":
        return "Bar Exam Practice";
      case "advanced":
        return "Advanced Quiz";
      case "weak-area":
        return "Weak Area Focus";
      default:
        return "Custom Quiz";
    }
  };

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
            onPress={onBack}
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
              {getQuizTitle()}
            </Text>
            <Text style={{ fontSize: 14, color: "#64748B", marginTop: 4 }}>
              Configure your quiz settings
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
        {/* Basic Settings */}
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
            <CustomDropdown
              value={config.questionCount}
              onValueChange={(value) =>
                setConfig((prev) => ({ ...prev, questionCount: value }))
              }
              options={questionCountOptions}
              placeholder="Select question count"
            />
          </View>

          {/* Answer Display Setting */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              paddingVertical: 8,
              marginBottom: 16,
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
                Show Answers Immediately
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: "#64748B",
                  marginTop: 2,
                }}
              >
                Show correct answer after each question
              </Text>
            </View>
            <Switch
              value={config.showAnswersImmediately}
              onValueChange={(value) =>
                setConfig((prev) => ({
                  ...prev,
                  showAnswersImmediately: value,
                }))
              }
              trackColor={{ false: "#E2E8F0", true: "#3B82F6" }}
              thumbColor="#FFFFFF"
            />
          </View>

          {/* Time Limit Setting */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              paddingVertical: 8,
              marginBottom: 16,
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
                Time Limit
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: "#64748B",
                  marginTop: 2,
                }}
              >
                Set a time limit for the entire quiz
              </Text>
            </View>
            <Switch
              value={config.timeLimit}
              onValueChange={(value) =>
                setConfig((prev) => ({ ...prev, timeLimit: value }))
              }
              trackColor={{ false: "#E2E8F0", true: "#F59E0B" }}
              thumbColor="#FFFFFF"
            />
          </View>

          {config.timeLimit && (
            <View style={{ marginBottom: 16 }}>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "600",
                  color: "#1F2937",
                  marginBottom: 8,
                }}
              >
                Time Limit (Minutes)
              </Text>
              <CustomDropdown
                value={config.timeLimitMinutes}
                onValueChange={(value) =>
                  setConfig((prev) => ({ ...prev, timeLimitMinutes: value }))
                }
                options={timeLimitOptions}
                placeholder="Select time limit"
              />
            </View>
          )}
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
              const isSelected = config.tracks.includes(track);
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
              const isSelected = config.difficulty.includes(level.value);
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

        {/* Advanced Options */}
        <ConfigSection title="Advanced Options" icon={Eye}>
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
                  Shuffle Questions
                </Text>
                <Text
                  style={{
                    fontSize: 14,
                    color: "#64748B",
                    marginTop: 2,
                  }}
                >
                  Randomize question order
                </Text>
              </View>
              <Switch
                value={config.shuffleQuestions}
                onValueChange={(value) =>
                  setConfig((prev) => ({ ...prev, shuffleQuestions: value }))
                }
                trackColor={{ false: "#E2E8F0", true: "#10B981" }}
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
                  Shuffle Answer Choices
                </Text>
                <Text
                  style={{
                    fontSize: 14,
                    color: "#64748B",
                    marginTop: 2,
                  }}
                >
                  Randomize answer order for each question
                </Text>
              </View>
              <Switch
                value={config.shuffleAnswers}
                onValueChange={(value) =>
                  setConfig((prev) => ({ ...prev, shuffleAnswers: value }))
                }
                trackColor={{ false: "#E2E8F0", true: "#10B981" }}
                thumbColor="#FFFFFF"
              />
            </View>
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
              • {config.questionCount} questions
            </Text>
            <Text style={{ fontSize: 14, color: "#475569" }}>
              • Difficulty: {config.difficulty.join(", ")}
            </Text>
            <Text style={{ fontSize: 14, color: "#475569" }}>
              • Answers:{" "}
              {config.showAnswersImmediately
                ? "After each question"
                : "At the end"}
            </Text>
            {config.timeLimit && (
              <Text style={{ fontSize: 14, color: "#475569" }}>
                • Time limit: {config.timeLimitMinutes} minutes
              </Text>
            )}
            {config.tracks.length > 0 && (
              <Text style={{ fontSize: 14, color: "#475569" }}>
                • Tracks: {config.tracks.join(", ")}
              </Text>
            )}
          </View>
        </View>

        {/* Start Quiz Button */}
        <TouchableOpacity
          onPress={() => onStartQuiz(config)}
          style={{
            backgroundColor: "#F59E0B",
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
            Start Quiz
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
