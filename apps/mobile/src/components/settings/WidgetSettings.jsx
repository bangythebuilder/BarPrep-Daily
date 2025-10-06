import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Switch, Alert, ActivityIndicator } from 'react-native';
import { 
  Smartphone, 
  Settings as SettingsIcon, 
  Eye, 
  Palette, 
  Clock,
  Info,
  ExternalLink
} from 'lucide-react-native';
import { useWidget } from '@/utils/widget/useWidget';

export default function WidgetSettings() {
  const {
    isWidgetSupported,
    widgetData,
    widgetSettings,
    loading,
    updateWidget,
    configureWidget,
    enableWidget,
    disableWidget,
    showWidgetInstructions,
    getWidgetStatus
  } = useWidget();

  const [localSettings, setLocalSettings] = useState({
    showTrack: true,
    showStreak: true,
    theme: 'auto',
    updateFrequency: 'daily'
  });

  const [widgetStatus, setWidgetStatus] = useState(null);

  useEffect(() => {
    if (widgetSettings) {
      setLocalSettings(prev => ({
        ...prev,
        ...widgetSettings
      }));
    }
  }, [widgetSettings]);

  useEffect(() => {
    loadWidgetStatus();
  }, []);

  const loadWidgetStatus = async () => {
    const status = await getWidgetStatus();
    setWidgetStatus(status);
  };

  const handleSettingChange = async (key, value) => {
    const newSettings = { ...localSettings, [key]: value };
    setLocalSettings(newSettings);
    
    const success = await configureWidget(newSettings);
    if (!success) {
      // Revert on failure
      setLocalSettings(localSettings);
      Alert.alert('Error', 'Failed to update widget settings');
    }
  };

  const handleEnableWidget = async () => {
    if (!widgetData && isWidgetSupported) {
      // Need initial rule data - this would typically come from the parent component
      Alert.alert(
        'Widget Setup',
        'To enable the widget, please make sure you have completed today\'s rule first.',
        [{ text: 'OK' }]
      );
      return;
    }
    
    const success = await enableWidget(widgetData);
    if (success) {
      await loadWidgetStatus();
    }
  };

  const handleDisableWidget = async () => {
    Alert.alert(
      'Disable Widget',
      'Are you sure you want to remove the BarPrep widget from your home screen?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Remove', 
          style: 'destructive',
          onPress: async () => {
            const success = await disableWidget();
            if (success) {
              await loadWidgetStatus();
            }
          }
        }
      ]
    );
  };

  const getThemeDisplayName = (theme) => {
    switch (theme) {
      case 'light': return 'Light';
      case 'dark': return 'Dark';
      case 'auto': return 'Auto';
      default: return 'Auto';
    }
  };

  const getStatusColor = () => {
    if (!widgetStatus) return '#94A3B8';
    
    switch (widgetStatus.status) {
      case 'active': return '#10B981';
      case 'stale': return '#F59E0B';
      case 'disabled': return '#64748B';
      case 'not_supported': return '#EF4444';
      default: return '#94A3B8';
    }
  };

  if (!isWidgetSupported) {
    return (
      <View style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        margin: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 4,
      }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
          <View style={{
            backgroundColor: '#FEE2E2',
            padding: 8,
            borderRadius: 12,
            marginRight: 12,
          }}>
            <Smartphone color="#EF4444" size={20} />
          </View>
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#1E293B' }}>
            Widget Not Supported
          </Text>
        </View>
        <Text style={{ fontSize: 14, color: '#64748B', lineHeight: 20 }}>
          Widgets are not available on this device or platform. 
          Widget functionality requires iOS 14+ or Android 8+.
        </Text>
      </View>
    );
  }

  return (
    <View style={{
      backgroundColor: '#FFFFFF',
      borderRadius: 16,
      padding: 20,
      margin: 20,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 8,
      elevation: 4,
    }}>
      {/* Header */}
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
        <View style={{
          backgroundColor: '#EEF2FF',
          padding: 8,
          borderRadius: 12,
          marginRight: 12,
        }}>
          <Smartphone color="#4F46E5" size={20} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#1E293B' }}>
            Home Screen Widget
          </Text>
          {widgetStatus && (
            <Text style={{ 
              fontSize: 12, 
              color: getStatusColor(),
              marginTop: 2
            }}>
              {widgetStatus.message}
            </Text>
          )}
        </View>
      </View>

      {/* Widget Status and Enable/Disable */}
      <View style={{ marginBottom: 20 }}>
        {!widgetData ? (
          <TouchableOpacity
            onPress={handleEnableWidget}
            disabled={loading}
            style={{
              backgroundColor: '#4F46E5',
              paddingVertical: 12,
              paddingHorizontal: 16,
              borderRadius: 12,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? (
              <ActivityIndicator size="small" color="#FFFFFF" />
            ) : (
              <>
                <Smartphone color="#FFFFFF" size={18} />
                <Text style={{
                  color: '#FFFFFF',
                  fontSize: 16,
                  fontWeight: '600',
                  marginLeft: 8,
                }}>
                  Enable Widget
                </Text>
              </>
            )}
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={handleDisableWidget}
            disabled={loading}
            style={{
              backgroundColor: '#EF4444',
              paddingVertical: 12,
              paddingHorizontal: 16,
              borderRadius: 12,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? (
              <ActivityIndicator size="small" color="#FFFFFF" />
            ) : (
              <>
                <Smartphone color="#FFFFFF" size={18} />
                <Text style={{
                  color: '#FFFFFF',
                  fontSize: 16,
                  fontWeight: '600',
                  marginLeft: 8,
                }}>
                  Remove Widget
                </Text>
              </>
            )}
          </TouchableOpacity>
        )}

        <TouchableOpacity
          onPress={showWidgetInstructions}
          style={{
            paddingVertical: 8,
            paddingHorizontal: 16,
            borderRadius: 8,
            marginTop: 8,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Info color="#64748B" size={16} />
          <Text style={{
            color: '#64748B',
            fontSize: 14,
            marginLeft: 6,
          }}>
            Setup Instructions
          </Text>
        </TouchableOpacity>
      </View>

      {/* Widget Configuration - Only show if widget is enabled */}
      {widgetData && (
        <>
          <View style={{
            height: 1,
            backgroundColor: '#E2E8F0',
            marginBottom: 20,
          }} />

          <Text style={{
            fontSize: 16,
            fontWeight: '600',
            color: '#1E293B',
            marginBottom: 16,
          }}>
            Widget Appearance
          </Text>

          {/* Show Track */}
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingVertical: 12,
          }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
              <Eye color="#64748B" size={16} style={{ marginRight: 12 }} />
              <View>
                <Text style={{ fontSize: 14, fontWeight: '500', color: '#1E293B' }}>
                  Show Subject Track
                </Text>
                <Text style={{ fontSize: 12, color: '#64748B' }}>
                  Display the legal subject area
                </Text>
              </View>
            </View>
            <Switch
              value={localSettings.showTrack}
              onValueChange={(value) => handleSettingChange('showTrack', value)}
              trackColor={{ false: '#E2E8F0', true: '#4F46E5' }}
              thumbColor={'#FFFFFF'}
            />
          </View>

          {/* Show Streak */}
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingVertical: 12,
          }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
              <Clock color="#64748B" size={16} style={{ marginRight: 12 }} />
              <View>
                <Text style={{ fontSize: 14, fontWeight: '500', color: '#1E293B' }}>
                  Show Study Streak
                </Text>
                <Text style={{ fontSize: 12, color: '#64748B' }}>
                  Display your current streak count
                </Text>
              </View>
            </View>
            <Switch
              value={localSettings.showStreak}
              onValueChange={(value) => handleSettingChange('showStreak', value)}
              trackColor={{ false: '#E2E8F0', true: '#4F46E5' }}
              thumbColor={'#FFFFFF'}
            />
          </View>

          {/* Theme */}
          <TouchableOpacity
            onPress={() => {
              const themes = ['auto', 'light', 'dark'];
              const currentIndex = themes.indexOf(localSettings.theme);
              const nextTheme = themes[(currentIndex + 1) % themes.length];
              handleSettingChange('theme', nextTheme);
            }}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingVertical: 12,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
              <Palette color="#64748B" size={16} style={{ marginRight: 12 }} />
              <View>
                <Text style={{ fontSize: 14, fontWeight: '500', color: '#1E293B' }}>
                  Widget Theme
                </Text>
                <Text style={{ fontSize: 12, color: '#64748B' }}>
                  Currently: {getThemeDisplayName(localSettings.theme)}
                </Text>
              </View>
            </View>
            <ExternalLink color="#64748B" size={16} />
          </TouchableOpacity>

          {/* Current Widget Preview */}
          {widgetData && (
            <View style={{
              backgroundColor: '#F8FAFC',
              padding: 16,
              borderRadius: 12,
              marginTop: 16,
            }}>
              <Text style={{
                fontSize: 12,
                fontWeight: '600',
                color: '#64748B',
                marginBottom: 8,
                textTransform: 'uppercase',
                letterSpacing: 0.5,
              }}>
                Widget Preview
              </Text>
              <Text style={{
                fontSize: 14,
                fontWeight: '600',
                color: '#1E293B',
                marginBottom: 4,
              }}>
                {widgetData.title}
              </Text>
              {localSettings.showTrack && (
                <Text style={{
                  fontSize: 11,
                  color: '#4F46E5',
                  marginBottom: 2,
                }}>
                  {widgetData.track}
                </Text>
              )}
              <Text style={{
                fontSize: 11,
                color: '#64748B',
                numberOfLines: 2,
              }}>
                {widgetData.rule_text}
              </Text>
              {localSettings.showStreak && widgetData.streak && (
                <Text style={{
                  fontSize: 10,
                  color: '#F59E0B',
                  marginTop: 4,
                }}>
                  🔥 {widgetData.streak} day streak
                </Text>
              )}
            </View>
          )}
        </>
      )}
    </View>
  );
}