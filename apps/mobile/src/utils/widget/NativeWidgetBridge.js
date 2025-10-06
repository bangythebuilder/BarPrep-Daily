import { NativeModules, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Fallback implementation for when native modules aren't available
class MockNativeModule {
  async updateWidget(data) {
    console.log('Mock: Widget update called with data:', data);
    return Promise.resolve(true);
  }

  async configureWidget(settings) {
    console.log('Mock: Widget configuration called with settings:', settings);
    return Promise.resolve(true);
  }

  async disableWidget() {
    console.log('Mock: Widget disabled');
    return Promise.resolve(true);
  }

  async setObject(key, value) {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error('Error setting object:', error);
      return false;
    }
  }

  async setItem(key, value) {
    try {
      await AsyncStorage.setItem(key, value);
      return true;
    } catch (error) {
      console.error('Error setting item:', error);
      return false;
    }
  }

  async registerBackgroundTask(taskName) {
    console.log('Mock: Background task registered:', taskName);
    return Promise.resolve(true);
  }

  async schedulePeriodicTask(taskName, interval) {
    console.log('Mock: Periodic task scheduled:', taskName, interval);
    return Promise.resolve(true);
  }
}

// Create mock native modules with fallback functionality
const mockModule = new MockNativeModule();

// Get native modules with fallbacks
const BarPrepWidgetManager = NativeModules.BarPrepWidgetManager || mockModule;
const UserDefaults = NativeModules.UserDefaults || mockModule;
const SharedPreferences = NativeModules.SharedPreferences || mockModule;
const BackgroundFetch = NativeModules.BackgroundFetch || mockModule;
const BackgroundJob = NativeModules.BackgroundJob || mockModule;

// Widget bridge class that provides a unified interface
class NativeWidgetBridge {
  constructor() {
    this.isNativeModuleAvailable = {
      widgetManager: NativeModules.BarPrepWidgetManager !== undefined,
      userDefaults: NativeModules.UserDefaults !== undefined,
      sharedPreferences: NativeModules.SharedPreferences !== undefined,
      backgroundFetch: NativeModules.BackgroundFetch !== undefined,
      backgroundJob: NativeModules.BackgroundJob !== undefined,
    };
  }

  /**
   * Check if native widget functionality is available
   */
  isNativeAvailable() {
    return Platform.OS === 'ios' || Platform.OS === 'android';
  }

  /**
   * Get platform-specific storage method
   */
  async storeWidgetData(key, data) {
    try {
      if (Platform.OS === 'ios') {
        if (this.isNativeModuleAvailable.userDefaults) {
          await UserDefaults.setObject(key, data);
        } else {
          // Fallback to AsyncStorage for iOS
          await AsyncStorage.setItem(key, JSON.stringify(data));
        }
      } else if (Platform.OS === 'android') {
        if (this.isNativeModuleAvailable.sharedPreferences) {
          await SharedPreferences.setItem(key, JSON.stringify(data));
        } else {
          // Fallback to AsyncStorage for Android
          await AsyncStorage.setItem(key, JSON.stringify(data));
        }
      } else {
        // Web or other platforms - use AsyncStorage
        await AsyncStorage.setItem(key, JSON.stringify(data));
      }
      return true;
    } catch (error) {
      console.error('Error storing widget data:', error);
      return false;
    }
  }

  /**
   * Update widget with new data
   */
  async updateWidget(widgetData) {
    try {
      // Always store data locally first
      await this.storeWidgetData('BarPrepWidgetData', widgetData);

      // Try to update native widget
      if (this.isNativeModuleAvailable.widgetManager) {
        await BarPrepWidgetManager.updateWidget(widgetData);
        console.log('Native widget updated successfully');
      } else {
        console.log('Native widget module not available - data stored for future use');
      }

      return true;
    } catch (error) {
      console.error('Error updating widget:', error);
      return false;
    }
  }

  /**
   * Configure widget settings
   */
  async configureWidget(settings) {
    try {
      // Store settings locally
      await AsyncStorage.setItem('widget_settings', JSON.stringify(settings));

      // Try to configure native widget
      if (this.isNativeModuleAvailable.widgetManager) {
        await BarPrepWidgetManager.configureWidget(settings);
        console.log('Native widget configured successfully');
      } else {
        console.log('Native widget module not available - settings stored for future use');
      }

      return true;
    } catch (error) {
      console.error('Error configuring widget:', error);
      return false;
    }
  }

  /**
   * Disable widget
   */
  async disableWidget() {
    try {
      // Clear local data
      await AsyncStorage.removeItem('BarPrepWidgetData');
      await AsyncStorage.removeItem('widget_settings');

      // Try to disable native widget
      if (this.isNativeModuleAvailable.widgetManager) {
        await BarPrepWidgetManager.disableWidget();
        console.log('Native widget disabled successfully');
      } else {
        console.log('Native widget module not available - local data cleared');
      }

      return true;
    } catch (error) {
      console.error('Error disabling widget:', error);
      return false;
    }
  }

  /**
   * Schedule background updates for the widget
   */
  async scheduleBackgroundUpdates() {
    try {
      if (Platform.OS === 'ios' && this.isNativeModuleAvailable.backgroundFetch) {
        await BackgroundFetch.registerBackgroundTask('updateBarPrepWidget');
        console.log('iOS background task registered');
      } else if (Platform.OS === 'android' && this.isNativeModuleAvailable.backgroundJob) {
        // Schedule for every 24 hours (86400000 ms)
        await BackgroundJob.schedulePeriodicTask('updateBarPrepWidget', 86400000);
        console.log('Android background job scheduled');
      } else {
        console.log('Background scheduling not available - using fallback method');
        // Store scheduling preference for when native modules become available
        await AsyncStorage.setItem('widget_background_updates_enabled', 'true');
      }

      return true;
    } catch (error) {
      console.error('Error scheduling background updates:', error);
      return false;
    }
  }

  /**
   * Get widget capability status
   */
  async getWidgetCapabilities() {
    return {
      platform: Platform.OS,
      nativeWidgetSupported: this.isNativeModuleAvailable.widgetManager,
      backgroundUpdatesSupported: Platform.OS === 'ios' 
        ? this.isNativeModuleAvailable.backgroundFetch 
        : this.isNativeModuleAvailable.backgroundJob,
      storageMethod: this.isNativeModuleAvailable.userDefaults || this.isNativeModuleAvailable.sharedPreferences
        ? 'native'
        : 'asyncstorage',
      fallbackMode: !this.isNativeModuleAvailable.widgetManager
    };
  }

  /**
   * Create deep link URL for widget interactions
   */
  createWidgetDeepLink(action, params = {}) {
    const baseUrl = 'barprep://widget';
    const queryParams = new URLSearchParams({
      action,
      ...params
    });
    return `${baseUrl}?${queryParams.toString()}`;
  }

  /**
   * Validate widget data format
   */
  validateWidgetData(data) {
    const required = ['title', 'rule_text', 'track', 'ruleId', 'lastUpdated'];
    const missing = required.filter(field => !data[field]);
    
    if (missing.length > 0) {
      console.warn('Widget data missing required fields:', missing);
      return false;
    }

    return true;
  }
}

export default new NativeWidgetBridge();