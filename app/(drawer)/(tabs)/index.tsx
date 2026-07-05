import { StyleSheet, View, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import Ionicons from '@expo/vector-icons/Ionicons';

import { HelloWave } from '@/components/hello-wave';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';

const FEED_POSTS = [
  {
    id: '1',
    author: 'Chef Pinoy',
    avatar: 'https://picsum.photos',
    time: '2 hrs ago',
    text: 'Sharing my top-secret',
    image: 'https://picsum.photos',
    likes: '124',
    comments: '42',
  },
  {
    id: '2',
    author: 'Maria Santos',
    avatar: 'https://picsum.photos',
    time: '5 hrs ago',
    text: 'Just finished my 5K run.',
    image: 'https://picsum.photos',
    likes: '89',
    comments: '12',
  }
];

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? 'light'];
  const isDark = colorScheme === 'dark';

  return (
    <SafeAreaView edges={['top']} style={[styles.container, { backgroundColor: themeColors.background }]}>
      
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <ThemedView style={styles.titleContainer}>
          <ThemedText type="title">Feed</ThemedText>
        </ThemedView>

        {/* New "What's on your mind?" Creation Container */}
        <ThemedView style={[styles.createPostContainer, { borderColor: isDark ? '#333' : '#e5e5e5' }]}>
          <View style={styles.inputRow}>
            {/* Using a placeholder avatar for the active user */}
            <Image source={{ uri: 'https://picsum.photos' }} style={styles.avatar} />
            <TouchableOpacity style={[styles.textInputMock, { backgroundColor: isDark ? '#262626' : '#f0f2f5' }]}>
              <ThemedText style={styles.placeholderText}>What's on your mind?</ThemedText>
            </TouchableOpacity>
          </View>

          <View style={[styles.actionRow, { borderTopColor: isDark ? '#333' : '#f0f2f5' }]}>
            <TouchableOpacity style={styles.creationActionButton}>
              <Ionicons name="videocam" size={18} color="#f02849" />
              <ThemedText style={styles.actionButtonText}>Live</ThemedText>
            </TouchableOpacity>

            <View style={[styles.divider, { backgroundColor: isDark ? '#333' : '#e5e5e5' }]} />

            <TouchableOpacity style={styles.creationActionButton}>
              <Ionicons name="images" size={18} color="#45bd62" />
              <ThemedText style={styles.actionButtonText}>Photo</ThemedText>
            </TouchableOpacity>

            <View style={[styles.divider, { backgroundColor: isDark ? '#333' : '#e5e5e5' }]} />

            <TouchableOpacity style={styles.creationActionButton}>
              <Ionicons name="happy" size={18} color="#f7b928" />
              <ThemedText style={styles.actionButtonText}>Feeling</ThemedText>
            </TouchableOpacity>
          </View>
        </ThemedView>

        {/* Feed Posts */}
        {FEED_POSTS.map((post) => (
          <ThemedView key={post.id} style={[styles.feedCard, { borderColor: isDark ? '#333' : '#ccc' }]}>
            
            <View style={styles.authorRow}>
              <Image source={{ uri: post.avatar }} style={styles.avatar} />
              <View style={styles.authorMeta}>
                <ThemedText type="defaultSemiBold">{post.author}</ThemedText>
                <ThemedText style={styles.timeText}>{post.time}</ThemedText>
              </View>
              <TouchableOpacity style={styles.moreButton}>
                <Ionicons name="ellipsis-horizontal" size={20} color="#8E8E93" />
              </TouchableOpacity>
            </View>

            {/* Card Body Description */}
            <ThemedText style={styles.postText}>{post.text}</ThemedText>

            {/* Card Body Media */}
            <Image source={{ uri: post.image }} style={styles.postImage} />

            {/* Card Footer Interaction Controls */}
            <View style={[styles.interactionBar, { borderTopColor: isDark ? '#333' : '#e5e5e5' }]}>
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="heart-outline" size={22} color="#8E8E93" />
                <ThemedText style={styles.actionCount}>{post.likes}</ThemedText>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="chatbubble-outline" size={20} color="#8E8E93" />
                <ThemedText style={styles.actionCount}>{post.comments}</ThemedText>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="share-social-outline" size={20} color="#8E8E93" />
              </TouchableOpacity>
            </View>

          </ThemedView>
        ))}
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
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 20,
  },
  /* New Styles for the Creation Container */
  createPostContainer: {
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    borderWidth: StyleSheet.hairlineWidth,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  textInputMock: {
    flex: 1,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  placeholderText: {
    color: '#8E8E93',
    fontSize: 15,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: 10,
  },
  creationActionButton: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 4,
  },
  actionButtonText: {
    fontSize: 13,
    fontWeight: '500',
  },
  divider: {
    width: StyleSheet.hairlineWidth,
    height: 16,
  },
  /* End of New Styles */
  feedCard: {
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  authorMeta: {
    flex: 1,
  },
  timeText: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 2,
  },
  moreButton: {
    padding: 4,
  },
  postText: {
    fontSize: 15,
    lineHeight: 20,
    marginBottom: 10,
  },
  postImage: {
    width: '100%',
    height: 220,
    borderRadius: 8,
    marginBottom: 12,
  },
  interactionBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: 10,
    gap: 20,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  actionCount: {
    fontSize: 14,
    color: '#8E8E93',
  },
});
