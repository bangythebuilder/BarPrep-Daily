import React from 'react';
import { View, Text, Platform } from 'react-native';
import { Flame } from 'lucide-react-native';

export default function WidgetPreview({ 
  ruleData, 
  settings = {}, 
  theme = 'auto',
  size = 'small' // small, medium, large
}) {
  if (!ruleData) {
    return (
      <View style={getWidgetContainerStyle(size, theme)}>
        <Text style={getTextStyle('title', theme)}>
          BarPrep Daily
        </Text>
        <Text style={getTextStyle('subtitle', theme)}>
          No rule available
        </Text>
        <Text style={getTextStyle('body', theme)}>
          Complete today's rule to enable widget
        </Text>
      </View>
    );
  }

  const { title, rule_text, track, streak } = ruleData;
  const { showTrack = true, showStreak = true } = settings;

  return (
    <View style={getWidgetContainerStyle(size, theme)}>
      {/* Header with app name and streak */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <Text style={getTextStyle('header', theme)}>
          BarPrep Daily
        </Text>
        {showStreak && streak && (
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Flame color={getColorForTheme('accent', theme)} size={12} />
            <Text style={getTextStyle('streak', theme)}>
              {streak}
            </Text>
          </View>
        )}
      </View>

      {/* Track badge */}
      {showTrack && track && (
        <View style={{
          backgroundColor: getColorForTheme('trackBg', theme),
          paddingHorizontal: 6,
          paddingVertical: 2,
          borderRadius: 8,
          alignSelf: 'flex-start',
          marginBottom: 6,
        }}>
          <Text style={getTextStyle('track', theme)}>
            {track}
          </Text>
        </View>
      )}

      {/* Rule title */}
      <Text style={getTextStyle('title', theme)} numberOfLines={size === 'small' ? 2 : 3}>
        {title}
      </Text>

      {/* Rule preview text */}
      {size !== 'small' && (
        <Text style={getTextStyle('body', theme)} numberOfLines={size === 'medium' ? 2 : 4}>
          {rule_text}
        </Text>
      )}

      {/* Tap to open indicator */}
      <Text style={getTextStyle('caption', theme)}>
        Tap to open app
      </Text>
    </View>
  );
}

// Helper functions for styling based on theme and platform
function getWidgetContainerStyle(size, theme) {
  const baseStyle = {
    borderRadius: Platform.OS === 'ios' ? 16 : 12,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  };

  // Size variations
  const sizeStyles = {
    small: { minHeight: 120, maxWidth: 160 },
    medium: { minHeight: 160, maxWidth: 320 },
    large: { minHeight: 200, maxWidth: 320 }
  };

  // Theme-based background
  const backgroundColor = getColorForTheme('background', theme);

  return {
    ...baseStyle,
    ...sizeStyles[size],
    backgroundColor,
  };
}

function getTextStyle(type, theme) {
  const baseColor = getColorForTheme('text', theme);
  const secondaryColor = getColorForTheme('textSecondary', theme);
  const accentColor = getColorForTheme('accent', theme);

  const styles = {
    header: {
      fontSize: 10,
      fontWeight: '600',
      color: accentColor,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    streak: {
      fontSize: 10,
      fontWeight: '600',
      color: accentColor,
      marginLeft: 2,
    },
    track: {
      fontSize: 9,
      fontWeight: '500',
      color: accentColor,
      textTransform: 'uppercase',
    },
    title: {
      fontSize: 12,
      fontWeight: '600',
      color: baseColor,
      marginBottom: 4,
      lineHeight: 16,
    },
    body: {
      fontSize: 10,
      color: secondaryColor,
      marginBottom: 6,
      lineHeight: 14,
    },
    subtitle: {
      fontSize: 11,
      fontWeight: '500',
      color: baseColor,
      marginBottom: 4,
    },
    caption: {
      fontSize: 8,
      color: secondaryColor,
      marginTop: 'auto',
      textAlign: 'center',
    }
  };

  return styles[type] || styles.body;
}

function getColorForTheme(colorType, theme) {
  // Determine if we should use dark or light colors
  const isDark = theme === 'dark' || (theme === 'auto' && shouldUseDarkTheme());

  const lightColors = {
    background: '#FFFFFF',
    text: '#1E293B',
    textSecondary: '#64748B',
    accent: '#4F46E5',
    trackBg: '#EEF2FF',
  };

  const darkColors = {
    background: '#1E293B',
    text: '#F1F5F9',
    textSecondary: '#94A3B8',
    accent: '#818CF8',
    trackBg: 'rgba(129, 140, 248, 0.2)',
  };

  return isDark ? darkColors[colorType] : lightColors[colorType];
}

function shouldUseDarkTheme() {
  // In a real implementation, this would check system theme
  // For now, we'll default to light theme
  return false;
}

// Export additional preview variants for different use cases
export function SmallWidgetPreview(props) {
  return <WidgetPreview {...props} size="small" />;
}

export function MediumWidgetPreview(props) {
  return <WidgetPreview {...props} size="medium" />;
}

export function LargeWidgetPreview(props) {
  return <WidgetPreview {...props} size="large" />;
}