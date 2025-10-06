import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";
import NativeWidgetBridge from "./NativeWidgetBridge";

// Widget data structure
const WIDGET_DATA_KEY = "widget_daily_rule_data";
const WIDGET_LAST_UPDATE_KEY = "widget_last_update";

class WidgetManager {
  constructor() {
    this.isSupported = NativeWidgetBridge.isNativeAvailable();
    this.bridge = NativeWidgetBridge;
  }

  /**
   * Check if widgets are supported on this platform
   */
  isWidgetSupported() {
    return this.isSupported;
  }

  /**
   * Update widget with today's rule data
   */
  async updateWidget(ruleData, userStats = {}) {
    if (!this.isSupported) {
      console.log("Widgets not supported on this platform");
      return false;
    }

    try {
      // Format widget content for different sizes
      const smallWidgetContent = {
        title: ruleData.title || "No rule available",
      };

      const mediumWidgetContent = {
        title: ruleData.title || "No rule available",
        preview: ruleData.rule_text
          ? ruleData.rule_text.length > 80
            ? ruleData.rule_text.substring(0, 80) + "..."
            : ruleData.rule_text
          : "Rule definition not available",
      };

      const widgetData = {
        // Keep original fields for compatibility
        title: ruleData.title || "No rule available",
        rule_text: ruleData.rule_text || "Rule definition not available",
        track: ruleData.track || "General",
        ruleId: ruleData.id,
        lastUpdated: new Date().toISOString(),

        // New formatted content for different widget sizes
        smallWidget: smallWidgetContent,
        mediumWidget: mediumWidgetContent,

        // Include user stats for internal tracking only (not for display)
        isRevealed: userStats.isRevealed || false,
        userId: userStats.userId || null,
      };

      // Validate data before updating
      if (!this.bridge.validateWidgetData(widgetData)) {
        console.error("Invalid widget data format");
        return false;
      }

      // Store widget data locally for persistence
      await AsyncStorage.setItem(WIDGET_DATA_KEY, JSON.stringify(widgetData));
      await AsyncStorage.setItem(
        WIDGET_LAST_UPDATE_KEY,
        new Date().toISOString(),
      );

      // Use the bridge to update the widget
      const success = await this.bridge.updateWidget(widgetData);

      if (success) {
        console.log("Widget updated successfully");
        return true;
      } else {
        console.error("Failed to update widget via bridge");
        return false;
      }
    } catch (error) {
      console.error("Error updating widget:", error);
      return false;
    }
  }

  /**
   * Get current widget data
   */
  async getWidgetData() {
    try {
      const data = await AsyncStorage.getItem(WIDGET_DATA_KEY);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error("Error getting widget data:", error);
      return null;
    }
  }

  /**
   * Schedule daily widget updates
   */
  async scheduleDailyUpdates() {
    if (!this.isSupported) return false;

    try {
      const success = await this.bridge.scheduleBackgroundUpdates();
      if (success) {
        console.log("Daily widget updates scheduled successfully");
        return true;
      } else {
        console.log("Failed to schedule background updates - using fallback");
        return false;
      }
    } catch (error) {
      console.error("Error scheduling widget updates:", error);
      return false;
    }
  }

  /**
   * Handle widget tap - open app to specific screen
   */
  async handleWidgetTap(params = {}) {
    try {
      const { ruleId, action } = params;

      if (action === "open_today" && ruleId) {
        // Deep link to today's rule screen
        return {
          screen: "(tabs)/today",
          params: { ruleId },
        };
      } else if (action === "open_quiz") {
        // Deep link to quiz screen
        return {
          screen: "(tabs)/quiz",
          params: {},
        };
      } else {
        // Default to today screen
        return {
          screen: "(tabs)/today",
          params: {},
        };
      }
    } catch (error) {
      console.error("Error handling widget tap:", error);
      return {
        screen: "(tabs)/today",
        params: {},
      };
    }
  }

  /**
   * Configure widget settings
   */
  async configureWidget(settings = {}) {
    if (!this.isSupported) return false;

    try {
      const widgetSettings = {
        showTrack: settings.showTrack !== false,
        updateFrequency: settings.updateFrequency || "daily",
        theme: settings.theme || "auto", // auto, light, dark
        ...settings,
      };

      const success = await this.bridge.configureWidget(widgetSettings);

      if (success) {
        console.log("Widget configured successfully");
        return true;
      } else {
        console.error("Failed to configure widget");
        return false;
      }
    } catch (error) {
      console.error("Error configuring widget:", error);
      return false;
    }
  }

  /**
   * Get widget settings
   */
  async getWidgetSettings() {
    try {
      const settings = await AsyncStorage.getItem("widget_settings");
      return settings
        ? JSON.parse(settings)
        : {
            showTrack: true,
            updateFrequency: "daily",
            theme: "auto",
          };
    } catch (error) {
      console.error("Error getting widget settings:", error);
      return {};
    }
  }

  /**
   * Remove/disable widget
   */
  async disableWidget() {
    if (!this.isSupported) return false;

    try {
      await AsyncStorage.removeItem(WIDGET_DATA_KEY);
      await AsyncStorage.removeItem(WIDGET_LAST_UPDATE_KEY);

      const success = await this.bridge.disableWidget();

      if (success) {
        console.log("Widget disabled successfully");
        return true;
      } else {
        console.error("Failed to disable widget");
        return false;
      }
    } catch (error) {
      console.error("Error disabling widget:", error);
      return false;
    }
  }

  /**
   * Get widget capabilities and status
   */
  async getWidgetCapabilities() {
    return await this.bridge.getWidgetCapabilities();
  }

  /**
   * Create deep link for widget actions
   */
  createDeepLink(action, params = {}) {
    return this.bridge.createWidgetDeepLink(action, params);
  }

  /**
   * Check if widget needs updating
   */
  async needsUpdate(currentRule) {
    try {
      const widgetData = await this.getWidgetData();

      if (!widgetData) return true;

      // Check if rule has changed
      if (widgetData.ruleId !== currentRule.id) return true;

      // Check if it's been more than 23 hours since last update
      const lastUpdate = new Date(widgetData.lastUpdated);
      const now = new Date();
      const hoursSinceUpdate = (now - lastUpdate) / (1000 * 60 * 60);

      return hoursSinceUpdate >= 23;
    } catch (error) {
      console.error("Error checking update needs:", error);
      return true;
    }
  }
}

export default new WidgetManager();
