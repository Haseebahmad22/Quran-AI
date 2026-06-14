import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '../../src/theme';
import { LinearGradient } from 'expo-linear-gradient';

export default function ExploreHubScreen() {
  const router = useRouter();
  const { colors, typography, spacing, borderRadius, shadows } = useTheme();

  const exploreItems = [
    { 
      id: 'stories', 
      title: 'Prophet Stories', 
      desc: 'Timeless lessons & wisdom.', 
      emoji: '📜', 
      route: '/explore/stories', 
      gradient: ['#0F4C3A', '#1A6B53'] as const,
      iconColor: colors.secondary
    },
    { 
      id: 'prayer', 
      title: 'Prayer Tracker', 
      desc: 'Log prayers & streak.', 
      emoji: '🕌', 
      route: '/explore/prayer', 
      gradient: ['#1C2A39', '#2C3E50'] as const,
      iconColor: '#64B5F6'
    },
    { 
      id: 'calendar', 
      title: 'Holy Calendar', 
      desc: 'Hijri dates & events.', 
      emoji: '🗓️', 
      route: '/explore/calendar', 
      gradient: ['#2E1B38', '#4A2A59'] as const,
      iconColor: '#BA68C8'
    },
    { 
      id: 'quiz', 
      title: 'Islamic Quiz', 
      desc: 'Gamified knowledge.', 
      emoji: '🏆', 
      route: '/explore/quiz', 
      gradient: ['#4A3B18', '#665223'] as const,
      iconColor: '#FFD54F'
    },
    { 
      id: 'qibla', 
      title: 'Qibla Finder', 
      desc: 'Direction of the Kaaba.', 
      emoji: '🧭', 
      route: '/explore/qibla', 
      gradient: ['#1B3A4B', '#12263A'] as const,
      iconColor: '#4DD0E1'
    },
    { 
      id: 'votd', 
      title: 'Daily Verse', 
      desc: 'Reflect on a new Ayah.', 
      emoji: '🌟', 
      route: '/explore/votd', 
      gradient: ['#4A2B29', '#381D1C'] as const,
      iconColor: '#FF8A65'
    },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.text.primary, fontFamily: typography.fontFamily.bold }]}>Explore</Text>
        <Text style={[styles.headerSubtitle, { color: colors.text.secondary }]}>Deepen your faith and knowledge</Text>
      </View>

      <View style={styles.list}>
        {exploreItems.map((item) => (
          <TouchableOpacity 
            key={item.id} 
            activeOpacity={0.8}
            onPress={() => router.push(item.route as any)}
            style={styles.cardContainer}
          >
            <LinearGradient
              colors={item.gradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.card, { borderRadius: borderRadius.xl }]}
            >
              <View style={styles.cardHeader}>
                <View style={[styles.iconBox, { backgroundColor: 'rgba(0,0,0,0.2)' }]}>
                  <Text style={{ fontSize: 28 }}>{item.emoji}</Text>
                </View>
              </View>
              
              <View style={styles.cardContent}>
                <Text style={[styles.cardTitle, { color: '#FFFFFF', fontFamily: typography.fontFamily.bold }]} numberOfLines={2}>{item.title}</Text>
                <Text style={[styles.cardDesc, { color: 'rgba(255,255,255,0.7)' }]} numberOfLines={2}>{item.desc}</Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingTop: 40,
    paddingBottom: 100,
  },
  header: {
    marginBottom: 32,
    paddingHorizontal: 4,
  },
  headerTitle: {
    fontSize: 34,
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 18,
  },
  list: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 16,
    paddingHorizontal: 4,
  },
  cardContainer: {
    width: '48%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
  },
  card: {
    padding: 20,
    minHeight: 180,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  cardContent: {
    marginTop: 'auto',
  },
  cardTitle: {
    fontSize: 18,
    marginBottom: 6,
    lineHeight: 24,
  },
  cardDesc: {
    fontSize: 13,
    lineHeight: 18,
  },
});
