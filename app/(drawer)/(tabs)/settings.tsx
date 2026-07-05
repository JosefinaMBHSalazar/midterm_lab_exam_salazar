import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Platform, Switch } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useRouter } from 'expo-router';

type DrawerNavigation = DrawerNavigationProp<any>;

export default function SettingsScreen() {
  const systemColorScheme = useColorScheme();
  const navigation = useNavigation<DrawerNavigation>();
  const router = useRouter();

  // 1. Manage toggle states locally
  const [isDark, setIsDark] = useState(systemColorScheme === 'dark');
  const [pushNotifications, setPushNotifications] = useState(true);

  // 2. Derive active theme dynamically based on the state variable
  const activeScheme = isDark ? 'dark' : 'light';
  const themeColors = Colors[activeScheme];

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerLeft: () => (
        <Ionicons
          name="menu"
          size={28}
          color="#007AFF"
          onPress={() => navigation.toggleDrawer()}
          style={{ marginLeft: 15 }}
        />
      ),
    });
  }, [navigation]);

  return (
    <SafeAreaView edges={['top', 'bottom']} style={[styles.container, { backgroundColor: themeColors.background }]}>
      
      <ScrollView contentContainerStyle={styles.scrollContent}>

        <Text style={[styles.sectionHeader, { color: '#8E8E93' }]}>APP PREFERENCES</Text>
        <View style={[styles.sectionCard, { backgroundColor: isDark ? '#1C1C1E' : '#FFF', borderColor: isDark ? '#2C2C2E' : '#E5E5EA' }]}>
          
          {/* Dark Mode Toggle Row */}
          <View style={styles.settingRow}>
            <View style={styles.leftRowGroup}>
              <View style={[styles.iconWrapper, { backgroundColor: '#5856D6' }]}>
                <Ionicons name="moon" size={20} color="#FFF" />
              </View>
              <Text style={[styles.settingLabel, { color: themeColors.text }]}>Dark Mode</Text>
            </View>
            <Switch
              value={isDark}
              onValueChange={(value) => setIsDark(value)}
              trackColor={{ false: '#767577', true: '#34C759' }}
              thumbColor={Platform.OS === 'ios' ? undefined : isDark ? '#FFF' : '#f4f3f4'}
            />
          </View>

          <View style={[styles.divider, { backgroundColor: isDark ? '#2C2C2E' : '#E5E5EA' }]} />

          {/* Push Notifications Toggle Row */}
          <View style={styles.settingRow}>
            <View style={styles.leftRowGroup}>
              <View style={[styles.iconWrapper, { backgroundColor: '#34C759' }]}>
                <Ionicons name="notifications" size={20} color="#FFF" />
              </View>
              <Text style={[styles.settingLabel, { color: themeColors.text }]}>Push Notifications</Text>
            </View>
            <Switch
              value={pushNotifications}
              onValueChange={(value) => setPushNotifications(value)}
              trackColor={{ false: '#767577', true: '#34C759' }}
              thumbColor={Platform.OS === 'ios' ? undefined : pushNotifications ? '#FFF' : '#f4f3f4'}
            />
          </View>
        </View>

        <Text style={[styles.sectionHeader, { color: '#8E8E93' }]}>SYSTEM & SUPPORT</Text>
        <View style={[styles.sectionCard, { backgroundColor: isDark ? '#1C1C1E' : '#FFF', borderColor: isDark ? '#2C2C2E' : '#E5E5EA' }]}>
          
          <TouchableOpacity style={styles.settingRow} onPress={() => alert('Language pressed')}>
            <View style={styles.leftRowGroup}>
              <View style={[styles.iconWrapper, { backgroundColor: '#FF9500' }]}>
                <Ionicons name="globe" size={20} color="#FFF" />
              </View>
              <Text style={[styles.settingLabel, { color: themeColors.text }]}>Language</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#C7C7CC" />
          </TouchableOpacity>

          <View style={[styles.divider, { backgroundColor: isDark ? '#2C2C2E' : '#E5E5EA' }]} />

          <TouchableOpacity style={styles.settingRow} onPress={() => alert('Help & Feedback pressed')}>
            <View style={styles.leftRowGroup}>
              <View style={[styles.iconWrapper, { backgroundColor: '#8E8E93' }]}>
                <Ionicons name="help-circle" size={20} color="#FFF" />
              </View>
              <Text style={[styles.settingLabel, { color: themeColors.text }]}>Help & Feedback</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#C7C7CC" />
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  sectionHeader: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
    marginLeft: 8,
    letterSpacing: 0.5,
  },
  sectionCard: {
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    marginBottom: 24,
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    minHeight: 48,
  },
  leftRowGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrapper: {
    width: 30,
    height: 30,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingLabel: {
    fontSize: 16,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginLeft: 58, 
  },
});
