import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import {
  Lock,
  Calendar,
  CheckCircle,
  Circle,
  Archive,
} from "lucide-react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useUser } from "@/utils/auth/useUser";
import { usePremiumStatus } from "@/utils/auth/usePremiumStatus";

// Sample data removed - archive data now comes from API

export default function ArchiveScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user } = useUser();
  const { isPremium, hasPremiumAccess } = usePremiumStatus();
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [archiveData, setArchiveData] = useState({
    freeArchive: [],
    premiumArchive: [],
    counts: { total: 0, free_count: 0, premium_count: 0 }
  });
  const [loading, setLoading] = useState(true);

  const filters = [
    "All",
    "Evidence",
    "Contracts",
    "Torts",
    "Criminal Law",
    "Property",
    "Constitutional Law",
  ];

  useEffect(() => {
    if (user?.id) {
      loadArchiveData();
    }
  }, [user?.id, selectedFilter]);

  const loadArchiveData = async () => {
    if (!user?.id) return;
    
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (selectedFilter !== "All") {
        params.append('track', selectedFilter);
      }
      
      const response = await fetch(`/api/user/archive?${params.toString()}`);
      if (!response.ok) throw new Error("Failed to load archive data");
      
      const { success, data } = await response.json();
      if (success) {
        setArchiveData(data);
      }
    } catch (error) {
      console.error("Error loading archive data:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredFreeArchive = archiveData.freeArchive.filter((item) => {
    if (selectedFilter === "All") return true;
    return item.track === selectedFilter;
  });

  const filteredPremiumArchive = archiveData.premiumArchive.filter((item) => {
    if (selectedFilter === "All") return true;
    return item.track === selectedFilter;
  });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  const renderArchiveItem = ({ item }) => {
    const isLocked = item.is_premium && !hasPremiumAccess;

    return (
      <TouchableOpacity
        style={{
          backgroundColor: "#FFFFFF",
          borderRadius: 20,
          padding: 20,
          marginBottom: 16,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.08,
          shadowRadius: 12,
          elevation: 6,
          opacity: isLocked ? 0.6 : 1,
        }}
        disabled={isLocked}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <View style={{ flex: 1, marginRight: 16 }}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 8,
              }}
            >
              {/* Track Badge */}
              <View
                style={{
                  backgroundColor: "#F1F5F9",
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                  borderRadius: 12,
                  marginRight: 8,
                }}
              >
                <Text
                  style={{
                    fontSize: 11,
                    color: "#475569",
                    fontWeight: "600",
                    textTransform: "uppercase",
                    letterSpacing: 0.5,
                  }}
                >
                  {item.track}
                </Text>
              </View>

              <Text
                style={{ fontSize: 12, color: "#94A3B8", fontWeight: "500" }}
              >
                {formatDate(item.date)}
              </Text>

              {isLocked && (
                <Lock color="#94A3B8" size={12} style={{ marginLeft: 8 }} />
              )}
            </View>

            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: isLocked ? "#9CA3AF" : "#1E293B",
                lineHeight: 24,
              }}
            >
              {item.title}
            </Text>
          </View>

          <View
            style={{
              alignItems: "center",
              backgroundColor: item.completed
                ? isLocked
                  ? "#F8FAFC"
                  : "#F0FDF4"
                : "#F8FAFC",
              padding: 8,
              borderRadius: 12,
            }}
          >
            {item.completed ? (
              <CheckCircle color={isLocked ? "#9CA3AF" : "#16A34A"} size={20} />
            ) : (
              <Circle color={isLocked ? "#9CA3AF" : "#CBD5E1"} size={20} />
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const showUpgradePrompt = () => {
    router.push("/premium");
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#FAFBFC" }}>
      <StatusBar style="dark" />

      <View
        style={{ paddingTop: insets.top + 20, paddingHorizontal: 20, flex: 1 }}
      >
        {/* Header */}
        <Text
          style={{
            fontSize: 32,
            fontWeight: "700",
            color: "#1E293B",
            marginBottom: 8,
          }}
        >
          Archive
        </Text>
        <Text style={{ fontSize: 16, color: "#64748B", marginBottom: 28 }}>
          Review your past rules and questions
        </Text>

        {/* Filter Tabs - Enhanced Design */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 24 }}
          contentContainerStyle={{ paddingRight: 20, paddingLeft: 4 }}
        >
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter}
              onPress={() => setSelectedFilter(filter)}
              style={{
                backgroundColor:
                  selectedFilter === filter ? "#3B82F6" : "#FFFFFF",
                paddingHorizontal: 16,
                paddingVertical: 10,
                borderRadius: 20,
                marginRight: 12,
                width: 140, // Fixed width to lock size exactly
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: selectedFilter === filter ? 0.15 : 0.04,
                shadowRadius: selectedFilter === filter ? 8 : 4,
                elevation: selectedFilter === filter ? 4 : 2,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text
                style={{
                  color: selectedFilter === filter ? "#FFFFFF" : "#64748B",
                  fontSize: 14,
                  fontWeight: "600",
                  textAlign: "center",
                }}
              >
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Loading State */}
        {loading ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" color="#3B82F6" />
            <Text style={{ marginTop: 16, color: "#64748B" }}>Loading archive...</Text>
          </View>
        ) : (
          <>
            {/* Free Archive List */}
            <FlatList
              data={filteredFreeArchive}
              renderItem={renderArchiveItem}
              keyExtractor={(item) => item.id.toString()}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
              ListEmptyComponent={() => (
            <View
              style={{
                backgroundColor: "#FFFFFF",
                padding: 32,
                borderRadius: 24,
                alignItems: "center",
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.08,
                shadowRadius: 12,
                elevation: 6,
                marginTop: 40,
              }}
            >
              <Archive color="#94A3B8" size={48} style={{ marginBottom: 16 }} />
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "600",
                  color: "#1E293B",
                  textAlign: "center",
                  marginBottom: 8,
                }}
              >
                No Rules Yet
              </Text>
              <Text
                style={{
                  fontSize: 15,
                  color: "#64748B",
                  textAlign: "center",
                  lineHeight: 22,
                }}
              >
                Complete some daily rules to see them here!
              </Text>
            </View>
          )}
          ListFooterComponent={() => (
            <>
              {/* Premium Section */}
              {filteredPremiumArchive.length > 0 && (
                <View style={{ marginTop: 32 }}>
                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 20,
                      paddingHorizontal: 4,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 20,
                        fontWeight: "600",
                        color: "#1E293B",
                      }}
                    >
                      Premium Archive
                    </Text>
                    {!hasPremiumAccess && (
                      <TouchableOpacity
                        onPress={showUpgradePrompt}
                        style={{
                          backgroundColor: "#F59E0B",
                          paddingHorizontal: 16,
                          paddingVertical: 8,
                          borderRadius: 20,
                          shadowColor: "#F59E0B",
                          shadowOffset: { width: 0, height: 2 },
                          shadowOpacity: 0.3,
                          shadowRadius: 4,
                          elevation: 3,
                        }}
                      >
                        <Text
                          style={{
                            color: "#FFFFFF",
                            fontSize: 12,
                            fontWeight: "600",
                          }}
                        >
                          Upgrade
                        </Text>
                      </TouchableOpacity>
                    )}
                  </View>

                  {filteredPremiumArchive.map((item) => (
                    <View key={item.id}>{renderArchiveItem({ item })}</View>
                  ))}
                </View>
              )}

              {/* Free Limit Notice - Enhanced Design */}
              {!hasPremiumAccess && (
                <View
                  style={{
                    backgroundColor: "#FFFFFF",
                    borderRadius: 20,
                    padding: 24,
                    marginTop: 32,
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.08,
                    shadowRadius: 12,
                    elevation: 6,
                    borderLeftWidth: 4,
                    borderLeftColor: "#F59E0B",
                  }}
                >
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: "600",
                      color: "#1E293B",
                      marginBottom: 8,
                    }}
                  >
                    Free Account Limit
                  </Text>
                  <Text
                    style={{
                      fontSize: 14,
                      color: "#64748B",
                      lineHeight: 22,
                      marginBottom: 16,
                    }}
                  >
                    You can access the last 7 days of rules. Upgrade to Premium
                    for full archive access and more features.
                  </Text>

                  <TouchableOpacity
                    onPress={showUpgradePrompt}
                    style={{
                      backgroundColor: "#F59E0B",
                      paddingVertical: 14,
                      paddingHorizontal: 20,
                      borderRadius: 12,
                      alignSelf: "flex-start",
                      shadowColor: "#F59E0B",
                      shadowOffset: { width: 0, height: 4 },
                      shadowOpacity: 0.3,
                      shadowRadius: 8,
                      elevation: 4,
                    }}
                  >
                    <Text
                      style={{
                        color: "#FFFFFF",
                        fontSize: 14,
                        fontWeight: "600",
                      }}
                    >
                      Upgrade to Premium
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </>
          )}
        />
          </>
        )}
      </View>
    </View>
  );
}
