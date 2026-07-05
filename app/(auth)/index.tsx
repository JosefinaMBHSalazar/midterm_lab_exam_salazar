import { Text, View, StyleSheet, Pressable } from 'react-native';
import { Link, Href } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.text}>Welcome to Fitness Diet App</Text>
        
        <FontAwesome name="heartbeat" size={40} color="#4f4c4c" style={styles.icon} />
        
        <Link href={"/(drawer)/(tabs)/explore" as Href} asChild>
          <Pressable style={styles.button}>
            <Text style={styles.buttonLabel}>Get Started</Text>
          </Pressable>
        </Link>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2026 Midterm Lab Exam. React Native</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#000000',
    marginBottom: 20,
    fontSize: 45,
    fontWeight: 'bold',
  },
  icon: {
    marginBottom: 30, 
  },
  button: {
    backgroundColor: '#133991',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonLabel: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 16,
  },
  footer: {
    backgroundColor: '#f8f9fa',
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
  },
  footerText: {
    color: '#6c757d',
    fontSize: 14,
  },
});
