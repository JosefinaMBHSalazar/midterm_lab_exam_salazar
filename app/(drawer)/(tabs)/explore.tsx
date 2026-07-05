import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';

import { ThemedText } from '@/components/themed-text';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';

export default function ScannerScreen() {
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? 'light'];
  const isDark = colorScheme === 'dark';

  return (
    <SafeAreaView edges={['top', 'bottom']} style={[styles.container, { backgroundColor: themeColors.background }]}>
      <View style={styles.centerContainer}>
        
        <View style={[styles.viewfinder, { borderColor: isDark ? '#333' : '#e5e5e5' }]}>
          
          <Ionicons name="qr-code-outline" size={64} color={isDark ? '#ffffff' : '#007AFF'} style={styles.centerIcon} />

          <View style={[styles.corner, styles.topLeft, { borderColor: isDark ? '#ffffff' : '#007AFF' }]} />
          <View style={[styles.corner, styles.topRight, { borderColor: isDark ? '#ffffff' : '#007AFF' }]} />
          <View style={[styles.corner, styles.bottomLeft, { borderColor: isDark ? '#ffffff' : '#007AFF' }]} />
          <View style={[styles.corner, styles.bottomRight, { borderColor: isDark ? '#ffffff' : '#007AFF' }]} />
        </View>

        <ThemedText style={styles.hintText}>Scan QR code</ThemedText>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  viewfinder: {
    width: 260,
    height: 260,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
    borderWidth: 1,
    position: 'relative',
    borderRadius: 16,
  },
  centerIcon: {
    opacity: 0.85,
  },
  corner: {
    position: 'absolute',
    width: 24,
    height: 24,
  },
  topLeft: {
    top: -2,
    left: -2,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderTopLeftRadius: 16,
  },
  topRight: {
    top: -2,
    right: -2,
    borderTopWidth: 4,
    borderRightWidth: 4,
    borderTopRightRadius: 16,
  },
  bottomLeft: {
    bottom: -2,
    left: -2,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
    borderBottomLeftRadius: 16,
  },
  bottomRight: {
    bottom: -2,
    right: -2,
    borderBottomWidth: 4,
    borderRightWidth: 4,
    borderBottomRightRadius: 16,
  },
  hintText: {
    marginTop: 24,
    fontSize: 15,
    color: '#8E8E93',
    fontWeight: '500',
    textAlign: 'center',
  },
});
