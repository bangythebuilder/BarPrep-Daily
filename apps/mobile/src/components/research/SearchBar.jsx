import React from "react";
import { View, TextInput, TouchableOpacity, Text } from "react-native";
import { Search } from "lucide-react-native";

export default function SearchBar({
  searchQuery,
  setSearchQuery,
  handleSearch,
  loading,
  searchInputRef,
  handleSearchInputFocus,
  handleSearchInputBlur,
}) {
  return (
    <View style={{ position: "relative", marginBottom: 16 }}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <View
          style={{
            flex: 1,
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "#F8FAFC",
            borderRadius: 12,
            paddingHorizontal: 16,
            paddingVertical: 12,
          }}
        >
          <Search color="#64748B" size={20} style={{ marginRight: 12 }} />
          <TextInput
            placeholder="Search rules, cases, or legal topics..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearch}
            style={{
              flex: 1,
              fontSize: 16,
              color: "#1E293B",
            }}
            returnKeyType="search"
            ref={searchInputRef}
            onFocus={handleSearchInputFocus}
            onBlur={handleSearchInputBlur}
          />
        </View>
        <TouchableOpacity
          onPress={handleSearch}
          disabled={loading}
          style={{
            backgroundColor: "#4F46E5",
            paddingHorizontal: 20,
            paddingVertical: 12,
            borderRadius: 12,
            marginLeft: 12,
            opacity: loading ? 0.6 : 1,
          }}
        >
          <Text style={{ color: "#FFFFFF", fontSize: 14, fontWeight: "600" }}>
            {loading ? "..." : "Search"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
