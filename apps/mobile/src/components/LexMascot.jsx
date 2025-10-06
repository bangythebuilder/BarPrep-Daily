import React from "react";
import { View, Text } from "react-native";
import { Image } from "expo-image";

const LexMascot = ({
  level = "student",
  mood = "happy",
  size = 60,
  showTitle = true,
  showBackground = true,
  onPress = null,
}) => {
  // Lex progression levels: student, associate, partner, judge, chief_justice

  const getLexImageUri = () => {
    switch (level) {
      case "associate":
        // Use the uploaded Associate Lex image
        return "https://ucarecdn.com/80c72dbc-ed2e-46be-b3bf-0e248f65b4f2/-/format/auto/"; // This will be updated with the permanent URL
      case "partner":
        // Use the uploaded Partner Lex image
        return "https://ucarecdn.com/80c72dbc-ed2e-46be-b3bf-0e248f65b4f2/-/format/auto/"; // This will be updated with the permanent Partner Lex URL
      case "judge":
        // Use the exact Judge Lex image provided by the user
        return "https://sdmntprnorthcentralus.oaiusercontent.com/files/00000000-aa04-622f-a9bc-4665429dccb3/raw?se=2025-10-01T18%3A28%3A44Z&sp=r&sv=2024-08-04&sr=b&scid=f329a556-13fa-5ac3-89a5-685280d07673&skoid=b0fd38cc-3d33-418f-920e-4798de4acdd1&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-10-01T11%3A22%3A52Z&ske=2025-10-02T11%3A22%3A52Z&sks=b&skv=2024-08-04&sig=YiaVRK9phFhUNCLQuhwYsWVdHt6W/4F7feHFMQnr6ns%3D";
      case "chief_justice":
        // Use the exact Chief Justice Lex image provided by the user
        return "https://sdmntpreastus.oaiusercontent.com/files/00000000-0444-61f9-b748-4c10501c0417/raw?se=2025-10-01T18%3A31%3A18Z&sp=r&sv=2024-08-04&sr=b&scid=eac22fe0-6b58-5cda-8902-056501494f68&skoid=b0fd38cc-3d33-418f-920e-4798de4acdd1&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-10-01T11%3A56%3A46Z&ske=2025-10-02T11%3A56%3A46Z&sks=b&skv=2024-08-04&sig=Sp2pnPoSsy%2BfyyhexKlJlwCoGOLOvX3UnkpzHRMra0s%3D";
      case "student":
      default:
        // Use the default image for other levels until we have specific images
        return "https://ucarecdn.com/80c72dbc-ed2e-46be-b3bf-0e248f65b4f2/-/format/auto/";
    }
  };

  const getLexAppearance = () => {
    const baseStyle = {
      width: size,
      height: size,
      borderRadius: size / 2,
      justifyContent: "center",
      alignItems: "center",
      position: "relative",
    };

    if (!showBackground) {
      return {
        ...baseStyle,
        backgroundColor: "transparent",
      };
    }

    switch (level) {
      case "student":
        return {
          ...baseStyle,
          backgroundColor: "#3B82F6", // Clean blue background like the image
        };
      case "associate":
        return {
          ...baseStyle,
          backgroundColor: "#10B981", // Green for associate
        };
      case "partner":
        return {
          ...baseStyle,
          backgroundColor: "#F59E0B", // Gold for partner
        };
      case "judge":
        return {
          ...baseStyle,
          backgroundColor: "#8B5CF6", // Purple for judge
          shadowColor: "#8B5CF6",
          shadowOffset: { width: 0, height: 3 },
          shadowOpacity: 0.2,
          shadowRadius: 6,
          elevation: 6,
        };
      case "chief_justice":
        return {
          ...baseStyle,
          backgroundColor: "#DC2626", // Red for chief justice
          shadowColor: "#DC2626",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
          elevation: 8,
        };
      default:
        return {
          ...baseStyle,
          backgroundColor: "#64748B",
        };
    }
  };

  const getLexImage = () => {
    // Get the base image size
    const imageSize = showBackground ? size * 0.85 : size;

    // Get mood effects
    const getMoodEffects = () => {
      switch (mood) {
        case "excited":
          return {
            transform: [{ scale: 1.05 }],
          };
        case "sad":
          return {
            opacity: 0.8,
            transform: [{ scale: 0.95 }],
          };
        default:
          return {};
      }
    };

    return (
      <View style={{ alignItems: "center", justifyContent: "center" }}>
        {/* Level-specific accessory effects */}
        {level === "judge" && showBackground && (
          <View
            style={{
              position: "absolute",
              top: -size * 0.1,
              left: -size * 0.05,
              width: size * 1.1,
              height: size * 0.15,
              backgroundColor: "#F3F4F6",
              borderRadius: size * 0.075,
              zIndex: -1,
              opacity: 0.8,
            }}
          />
        )}

        {level === "chief_justice" && showBackground && (
          <View
            style={{
              position: "absolute",
              top: -size * 0.12,
              left: size * 0.1,
              width: size * 0.8,
              height: size * 0.1,
              backgroundColor: "#F59E0B",
              borderRadius: 4,
              zIndex: 1,
            }}
          >
            {/* Crown points */}
            {[0.2, 0.5, 0.8].map((pos, idx) => (
              <View
                key={idx}
                style={{
                  position: "absolute",
                  top: -size * 0.04,
                  left: size * 0.8 * pos - 2,
                  width: 4,
                  height: size * 0.06,
                  backgroundColor: "#F59E0B",
                  borderRadius: 2,
                }}
              />
            ))}
          </View>
        )}

        {/* Main Lex Image */}
        <Image
          source={{
            uri: getLexImageUri(),
          }}
          style={{
            width: imageSize,
            height: imageSize,
            borderRadius: imageSize / 2,
            ...getMoodEffects(),
          }}
          contentFit="cover"
          transition={200}
        />

        {/* Mood indicators */}
        {mood === "excited" && (
          <>
            <Text
              style={{
                position: "absolute",
                top: -8,
                left: -8,
                fontSize: size * 0.12,
              }}
            >
              ✨
            </Text>
            <Text
              style={{
                position: "absolute",
                top: -8,
                right: -8,
                fontSize: size * 0.12,
              }}
            >
              ✨
            </Text>
          </>
        )}

        {mood === "sad" && (
          <Text
            style={{
              position: "absolute",
              bottom: -6,
              fontSize: size * 0.08,
            }}
          >
            💧
          </Text>
        )}

        {/* Level badges for higher levels */}
        {level === "partner" && showBackground && (
          <View
            style={{
              position: "absolute",
              bottom: -size * 0.08,
              right: -size * 0.08,
              width: size * 0.25,
              height: size * 0.25,
              backgroundColor: "#1F2937",
              borderRadius: size * 0.125,
              borderWidth: 2,
              borderColor: "#F59E0B",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text style={{ fontSize: size * 0.08, color: "#F59E0B" }}>💼</Text>
          </View>
        )}
      </View>
    );
  };

  const getLexTitle = () => {
    switch (level) {
      case "student":
        return "Student Lex";
      case "associate":
        return "Associate Lex";
      case "partner":
        return "Partner Lex";
      case "judge":
        return "Judge Lex";
      case "chief_justice":
        return "Chief Justice Lex";
      default:
        return "Lex";
    }
  };

  const getLexPersonality = () => {
    switch (level) {
      case "student":
        return "📖 Learning together!";
      case "associate":
        return "💪 Working hard!";
      case "partner":
        return "🎯 Leading the way!";
      case "judge":
        return "⚖️ Justice for all!";
      case "chief_justice":
        return "👑 Supreme wisdom!";
      default:
        return "🦅 Your study buddy!";
    }
  };

  const MascotContent = (
    <View style={{ alignItems: "center" }}>
      <View style={getLexAppearance()}>{getLexImage()}</View>
      {showTitle && (
        <>
          <Text
            style={{
              fontSize: 11,
              fontWeight: "700",
              color: "#1E293B",
              marginTop: 6,
              textAlign: "center",
            }}
          >
            {getLexTitle()}
          </Text>
          <Text
            style={{
              fontSize: 9,
              fontWeight: "500",
              color: "#64748B",
              marginTop: 2,
              textAlign: "center",
            }}
          >
            {getLexPersonality()}
          </Text>
        </>
      )}
    </View>
  );

  // If onPress is provided, wrap in TouchableOpacity
  if (onPress) {
    const { TouchableOpacity } = require("react-native");
    return (
      <TouchableOpacity onPress={onPress}>{MascotContent}</TouchableOpacity>
    );
  }

  return MascotContent;
};

export default LexMascot;
