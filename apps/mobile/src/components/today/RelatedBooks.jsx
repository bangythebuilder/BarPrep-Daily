import React from "react";
import { View, Text } from "react-native";
import { BookOpen } from "lucide-react-native";

export default function RelatedBooks({ isRevealed, relatedBooks }) {
  if (!isRevealed || relatedBooks.length === 0) {
    return null;
  }

  return (
    <View
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: 24,
        padding: 20,
        marginBottom: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 6,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <View
          style={{
            backgroundColor: "#FEF3C7",
            padding: 8,
            borderRadius: 12,
            marginRight: 12,
          }}
        >
          <BookOpen color="#F59E0B" size={18} />
        </View>
        <Text
          style={{
            fontSize: 16,
            fontWeight: "600",
            color: "#1E293B",
          }}
        >
          Recommended Study Books
        </Text>
      </View>

      {relatedBooks.slice(0, 3).map((book, index) => (
        <View
          key={index}
          style={{
            padding: 12,
            backgroundColor: "#F8FAFC",
            borderRadius: 12,
            marginBottom: 8,
          }}
        >
          <Text
            style={{
              fontSize: 14,
              fontWeight: "600",
              color: "#1E293B",
              marginBottom: 4,
            }}
          >
            {book.title}
          </Text>
          {book.author_name && (
            <Text
              style={{
                fontSize: 12,
                color: "#64748B",
                marginBottom: 4,
              }}
            >
              by {book.author_name.join(", ")}
            </Text>
          )}
          {book.first_publish_year && (
            <Text
              style={{
                fontSize: 11,
                color: "#94A3B8",
              }}
            >
              Published: {book.first_publish_year}
            </Text>
          )}
        </View>
      ))}
    </View>
  );
}
