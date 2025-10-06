import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  RefreshControl,
  ActivityIndicator,
  TextInput,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import {
  ArrowLeft,
  Edit3,
  Trash2,
  Share2,
  Search,
  Filter,
  PlusCircle,
  BookOpen,
  Eye,
  EyeOff,
  Crown,
  Users,
} from "lucide-react-native";
import { useAuth } from "@/utils/auth/useAuth";

export default function ManageCustomContentScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { isAuthenticated } = useAuth();

  const [customRules, setCustomRules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTrack, setSelectedTrack] = useState("");
  const [showPublicRules, setShowPublicRules] = useState(false);

  const tracks = [
    "All Tracks",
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

  useEffect(() => {
    if (isAuthenticated) {
      fetchCustomRules();
    }
  }, [isAuthenticated, selectedTrack, showPublicRules]);

  const fetchCustomRules = async () => {
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }

    try {
      const params = new URLSearchParams();
      if (selectedTrack && selectedTrack !== "All Tracks") {
        params.append("track", selectedTrack);
      }
      if (showPublicRules) {
        params.append("public", "true");
      }

      const response = await fetch(`/api/custom-rules?${params}`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success) {
        setCustomRules(result.data);
      } else {
        throw new Error(result.error || "Failed to fetch custom rules");
      }
    } catch (error) {
      console.error("Error fetching custom rules:", error);
      Alert.alert("Error", "Failed to load custom rules. Please try again.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    fetchCustomRules();
  };

  const handleDeleteRule = (ruleId, ruleTitle) => {
    Alert.alert(
      "Delete Rule",
      `Are you sure you want to delete "${ruleTitle}"? This action cannot be undone.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => deleteRule(ruleId),
        },
      ]
    );
  };

  const deleteRule = async (ruleId) => {
    try {
      const response = await fetch(`/api/custom-rules/${ruleId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success) {
        setCustomRules((prev) => prev.filter((rule) => rule.id !== ruleId));
        Alert.alert("Success", "Rule deleted successfully.");
      } else {
        throw new Error(result.error || "Failed to delete rule");
      }
    } catch (error) {
      console.error("Error deleting rule:", error);
      Alert.alert("Error", "Failed to delete rule. Please try again.");
    }
  };

  const handleEditRule = (rule) => {
    router.push({
      pathname: "/edit-custom-rule",
      params: { ruleId: rule.id },
    });
  };

  const filteredRules = customRules.filter(
    (rule) =>
      rule.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rule.track.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rule.rule_text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const RuleCard = ({ rule }) => (
    <View
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
        borderLeftWidth: 4,
        borderLeftColor: rule.is_public ? "#10B981" : "#3B82F6",
      }}
    >
      {/* Header */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 12,
        }}
      >
        <View style={{ flex: 1, marginRight: 12 }}>
          <View
            style={{
              backgroundColor: "#EEF2FF",
              paddingHorizontal: 8,
              paddingVertical: 4,
              borderRadius: 12,
              alignSelf: "flex-start",
              marginBottom: 8,
            }}
          >
            <Text
              style={{
                fontSize: 11,
                fontWeight: "600",
                color: "#4F46E5",
                textTransform: "uppercase",
                letterSpacing: 0.5,
              }}
            >
              {rule.track}
            </Text>
          </View>

          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: "#1E293B",
              lineHeight: 22,
            }}
          >
            {rule.title}
          </Text>

          {rule.original_title && (
            <Text
              style={{
                fontSize: 12,
                color: "#64748B",
                marginTop: 4,
                fontStyle: "italic",
              }}
            >
              Based on: {rule.original_title}
            </Text>
          )}
        </View>

        <View style={{ flexDirection: "row", gap: 8 }}>
          {rule.is_public ? (
            <View
              style={{
                backgroundColor: "#DCFCE7",
                padding: 6,
                borderRadius: 8,
              }}
            >
              <Users color="#10B981" size={16} />
            </View>
          ) : (
            <View
              style={{
                backgroundColor: "#F1F5F9",
                padding: 6,
                borderRadius: 8,
              }}
            >
              <Eye color="#64748B" size={16} />
            </View>
          )}

          <TouchableOpacity
            onPress={() => handleEditRule(rule)}
            style={{
              backgroundColor: "#EEF2FF",
              padding: 6,
              borderRadius: 8,
            }}
          >
            <Edit3 color="#4F46E5" size={16} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleDeleteRule(rule.id, rule.title)}
            style={{
              backgroundColor: "#FEE2E2",
              padding: 6,
              borderRadius: 8,
            }}
          >
            <Trash2 color="#EF4444" size={16} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Rule Preview */}
      <Text
        style={{
          fontSize: 14,
          color: "#475569",
          lineHeight: 20,
          marginBottom: 12,
        }}
        numberOfLines={3}
      >
        {rule.rule_text}
      </Text>

      {/* Footer */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <View
          style={{
            backgroundColor: "#F8FAFC",
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 8,
          }}
        >
          <Text
            style={{
              fontSize: 12,
              color: "#64748B",
              textTransform: "capitalize",
            }}
          >
            {rule.difficulty_level}
          </Text>
        </View>

        <Text
          style={{
            fontSize: 12,
            color: "#94A3B8",
          }}
        >
          {new Date(rule.created_at).toLocaleDateString()}
        </Text>
      </View>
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
          Please sign in to view and manage your custom rules.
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
            marginBottom: 16,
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
              My Custom Rules
            </Text>
            <Text style={{ fontSize: 14, color: "#64748B", marginTop: 4 }}>
              {filteredRules.length} rule{filteredRules.length !== 1 ? "s" : ""}{" "}
              found
            </Text>
          </View>

          <TouchableOpacity
            onPress={() => router.push("/create-custom-rule")}
            style={{
              backgroundColor: "#10B981",
              paddingHorizontal: 16,
              paddingVertical: 8,
              borderRadius: 12,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <PlusCircle color="#FFFFFF" size={16} style={{ marginRight: 6 }} />
            <Text style={{ color: "#FFFFFF", fontSize: 14, fontWeight: "600" }}>
              New
            </Text>
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "#F8FAFC",
            borderWidth: 1,
            borderColor: "#E2E8F0",
            borderRadius: 12,
            paddingHorizontal: 16,
            paddingVertical: 12,
            marginBottom: 12,
          }}
        >
          <Search color="#9CA3AF" size={18} style={{ marginRight: 12 }} />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search rules..."
            style={{
              flex: 1,
              fontSize: 16,
              color: "#1F2937",
            }}
          />
        </View>

        {/* Filters */}
        <View style={{ flexDirection: "row", gap: 12 }}>
          <TouchableOpacity
            onPress={() => setShowPublicRules(!showPublicRules)}
            style={{
              backgroundColor: showPublicRules ? "#10B981" : "#F1F5F9",
              paddingHorizontal: 12,
              paddingVertical: 6,
              borderRadius: 20,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <Users
              color={showPublicRules ? "#FFFFFF" : "#64748B"}
              size={14}
              style={{ marginRight: 6 }}
            />
            <Text
              style={{
                color: showPublicRules ? "#FFFFFF" : "#64748B",
                fontSize: 12,
                fontWeight: "600",
              }}
            >
              Public
            </Text>
          </TouchableOpacity>

          <View style={{ flex: 1 }}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 8 }}
            >
              {tracks.map((track) => (
                <TouchableOpacity
                  key={track}
                  onPress={() =>
                    setSelectedTrack(selectedTrack === track ? "" : track)
                  }
                  style={{
                    backgroundColor:
                      selectedTrack === track ? "#3B82F6" : "#F1F5F9",
                    paddingHorizontal: 12,
                    paddingVertical: 6,
                    borderRadius: 20,
                  }}
                >
                  <Text
                    style={{
                      color: selectedTrack === track ? "#FFFFFF" : "#64748B",
                      fontSize: 12,
                      fontWeight: "600",
                    }}
                  >
                    {track}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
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
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
      >
        {loading ? (
          <View
            style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
              paddingTop: 50,
            }}
          >
            <ActivityIndicator size="large" color="#3B82F6" />
            <Text
              style={{
                fontSize: 16,
                color: "#64748B",
                marginTop: 16,
              }}
            >
              Loading your custom rules...
            </Text>
          </View>
        ) : filteredRules.length === 0 ? (
          <View
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 16,
              padding: 32,
              alignItems: "center",
              marginTop: 50,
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
              {searchQuery || selectedTrack
                ? "No Rules Found"
                : "No Custom Rules Yet"}
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: "#64748B",
                textAlign: "center",
                lineHeight: 20,
                marginBottom: 20,
              }}
            >
              {searchQuery || selectedTrack
                ? "Try adjusting your search or filters"
                : "Create your first custom rule to get started"}
            </Text>
            {!searchQuery && !selectedTrack && (
              <TouchableOpacity
                onPress={() => router.push("/create-custom-rule")}
                style={{
                  backgroundColor: "#3B82F6",
                  paddingHorizontal: 20,
                  paddingVertical: 12,
                  borderRadius: 12,
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                <PlusCircle
                  color="#FFFFFF"
                  size={16}
                  style={{ marginRight: 8 }}
                />
                <Text
                  style={{
                    color: "#FFFFFF",
                    fontSize: 16,
                    fontWeight: "600",
                  }}
                >
                  Create Custom Rule
                </Text>
              </TouchableOpacity>
            )}
          </View>
        ) : (
          filteredRules.map((rule) => (
            <RuleCard key={rule.id} rule={rule} />
          ))
        )}
      </ScrollView>
    </View>
  );
}