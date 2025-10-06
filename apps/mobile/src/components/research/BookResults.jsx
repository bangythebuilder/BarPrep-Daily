import React from "react";
import { View, Text } from "react-native";
import { FileText } from "lucide-react-native";

export default function BookResults({ books }) {
  return (
    <View
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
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
        <FileText color="#F59E0B" size={18} style={{ marginRight: 8 }} />
        <Text style={{ fontSize: 16, fontWeight: "600", color: "#1E293B" }}>
          Study Books ({books.length})
        </Text>
      </View>
      {books.map((book, index) => (
        <View
          key={index}
          style={{
            padding: 16,
            backgroundColor: "#F8FAFC",
            borderRadius: 12,
            marginBottom: 12,
          }}
        >
          <Text
            style={{
              fontSize: 14,
              fontWeight: "600",
              color: "#1E293B",
              marginBottom: 6,
            }}
          >
            {book.title}
          </Text>
          {book.author_name && (
            <Text
              style={{
                fontSize: 12,
                color: "#64748B",
                marginBottom: 8,
              }}
            >
              by {book.author_name.join(", ")}
            </Text>
          )}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            {book.first_publish_year && (
              <Text style={{ fontSize: 11, color: "#94A3B8" }}>
                Published: {book.first_publish_year}
              </Text>
            )}
            {book.ratings_average && (
              <Text
                style={{
                  fontSize: 11,
                  color: "#F59E0B",
                  fontWeight: "600",
                }}
              >
                ⭐ {book.ratings_average.toFixed(1)}
              </Text>
            )}
          </View>
        </View>
      ))}
    </View>
  );
}
