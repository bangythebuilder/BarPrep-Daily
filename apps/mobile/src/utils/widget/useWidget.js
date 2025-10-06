import { useState, useEffect, useCallback } from 'react';
import { Alert, Linking } from 'react-native';
import WidgetManager from './WidgetManager';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useWidget = () => {
  const [isWidgetSupported, setIsWidgetSupported] = useState(false);
  const [widgetData, setWidgetData] = useState(null);
  const [widgetSettings, setWidgetSettings] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    initializeWidget();
  }, []);

  const initializeWidget = async () => {
    try {
      const supported = WidgetManager.isWidgetSupported();
      setIsWidgetSupported(supported);
      
      if (supported) {
        const data = await WidgetManager.getWidgetData();
        const settings = await WidgetManager.getWidgetSettings();
        setWidgetData(data);
        setWidgetSettings(settings);
      }
    } catch (error) {
      console.error('Error initializing widget:', error);
    }
  };

  /**
   * Update widget with new rule data
   */
  const updateWidget = useCallback(async (ruleData, userStats = {}) => {
    if (!isWidgetSupported) return false;

    try {
      setLoading(true);
      await WidgetManager.updateWidget(ruleData, userStats);
      const updatedData = await WidgetManager.getWidgetData();
      setWidgetData(updatedData);
      return true;
    } catch (error) {
      console.error('Error updating widget:', error);
      return false;
    } finally {
      setLoading(false);
    }
  }, [isWidgetSupported]);

  /**
   * Configure widget appearance and behavior
   */
  const configureWidget = useCallback(async (newSettings) => {
    if (!isWidgetSupported) return false;

    try {
      setLoading(true);
      await WidgetManager.configureWidget(newSettings);
      const updatedSettings = await WidgetManager.getWidgetSettings();
      setWidgetSettings(updatedSettings);
      return true;
    } catch (error) {
      console.error('Error configuring widget:', error);
      return false;
    } finally {
      setLoading(false);
    }
  }, [isWidgetSupported]);

  /**
   * Enable widget with initial setup
   */
  const enableWidget = useCallback(async (initialRuleData, userStats = {}) => {
    if (!isWidgetSupported) {
      Alert.alert(
        'Widget Not Supported',
        'Widgets are not available on this device.'
      );
      return false;
    }

    try {
      setLoading(true);
      
      // Update with initial data
      const success = await WidgetManager.updateWidget(initialRuleData, userStats);
      if (!success) throw new Error('Failed to initialize widget');

      // Schedule daily updates
      await WidgetManager.scheduleDailyUpdates();

      // Refresh local state
      const data = await WidgetManager.getWidgetData();
      setWidgetData(data);

      Alert.alert(
        'Widget Enabled',
        'Your BarPrep widget has been added to your home screen. You can now see your daily rule without opening the app!',
        [{ text: 'Great!', style: 'default' }]
      );

      return true;
    } catch (error) {
      console.error('Error enabling widget:', error);
      Alert.alert(
        'Widget Setup Failed',
        'There was an issue setting up your widget. Please try again.'
      );
      return false;
    } finally {
      setLoading(false);
    }
  }, [isWidgetSupported]);

  /**
   * Disable and remove widget
   */
  const disableWidget = useCallback(async () => {
    if (!isWidgetSupported) return false;

    try {
      setLoading(true);
      await WidgetManager.disableWidget();
      setWidgetData(null);
      
      Alert.alert(
        'Widget Disabled',
        'Your BarPrep widget has been removed. You can re-enable it anytime in settings.'
      );
      
      return true;
    } catch (error) {
      console.error('Error disabling widget:', error);
      return false;
    } finally {
      setLoading(false);
    }
  }, [isWidgetSupported]);

  /**
   * Show widget setup instructions
   */
  const showWidgetInstructions = useCallback(() => {
    Alert.alert(
      'Add BarPrep Widget',
      'To add the BarPrep widget to your home screen:\n\n' +
      '• iOS: Long press on your home screen, tap "+", search for "BarPrep"\n' +
      '• Android: Long press on home screen, tap "Widgets", find "BarPrep"\n\n' +
      'The widget will show your daily rule and study streak.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Enable Widget', onPress: () => enableWidget() }
      ]
    );
  }, [enableWidget]);

  /**
   * Handle deep links from widget taps
   */
  const handleWidgetDeepLink = useCallback(async (url) => {
    try {
      // Parse widget deep link
      if (url.includes('barprep://widget')) {
        const params = new URL(url).searchParams;
        const action = params.get('action');
        const ruleId = params.get('ruleId');
        
        return await WidgetManager.handleWidgetTap({ action, ruleId });
      }
      
      return null;
    } catch (error) {
      console.error('Error handling widget deep link:', error);
      return null;
    }
  }, []);

  /**
   * Check if widget needs update
   */
  const needsUpdate = useCallback(async (currentRuleData) => {
    if (!widgetData) return true;
    
    try {
      // Check if rule has changed
      if (widgetData.ruleId !== currentRuleData.id) return true;
      
      // Check if it's been more than a day since last update
      const lastUpdate = new Date(widgetData.lastUpdated);
      const now = new Date();
      const timeDiff = now - lastUpdate;
      const hoursDiff = timeDiff / (1000 * 60 * 60);
      
      return hoursDiff > 23; // Update if more than 23 hours old
    } catch (error) {
      console.error('Error checking widget update needs:', error);
      return true;
    }
  }, [widgetData]);

  /**
   * Get widget status for settings display
   */
  const getWidgetStatus = useCallback(() => {
    if (!isWidgetSupported) {
      return {
        status: 'not_supported',
        message: 'Widgets not supported on this device'
      };
    }
    
    if (!widgetData) {
      return {
        status: 'disabled',
        message: 'Widget not configured'
      };
    }
    
    const lastUpdate = new Date(widgetData.lastUpdated);
    const now = new Date();
    const timeDiff = now - lastUpdate;
    const minutesDiff = Math.floor(timeDiff / (1000 * 60));
    
    if (minutesDiff < 60) {
      return {
        status: 'active',
        message: `Updated ${minutesDiff} minutes ago`
      };
    } else if (minutesDiff < 1440) { // 24 hours
      const hoursDiff = Math.floor(minutesDiff / 60);
      return {
        status: 'active',
        message: `Updated ${hoursDiff} hours ago`
      };
    } else {
      return {
        status: 'stale',
        message: 'Widget needs update'
      };
    }
  }, [isWidgetSupported, widgetData]);

  return {
    isWidgetSupported,
    widgetData,
    widgetSettings,
    loading,
    updateWidget,
    configureWidget,
    enableWidget,
    disableWidget,
    showWidgetInstructions,
    handleWidgetDeepLink,
    needsUpdate,
    getWidgetStatus
  };
};