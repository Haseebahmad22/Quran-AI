import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { Stack } from 'expo-router';
import { User, Trophy, Flame, BookOpen } from 'lucide-react-native';
import { useTheme } from '../src/theme';
import { useStudyStore } from '../src/store/studyStore';

export default function ProfileScreen() {
  const { colors, typography, spacing, borderRadius, shadows } = useTheme();
  const { streak } = useStudyStore();

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={{ padding: spacing.md }}>
      <Stack.Screen options={{ title: 'My Profile', headerBackTitle: 'Back' }} />
      
      <View style={[styles.profileHeader, { backgroundColor: colors.surface, ...shadows.md }]}>
        <View style={styles.avatar}>
          <User color={colors.surface} size={40} />
        </View>
        <Text style={[styles.name, { color: colors.text.primary, fontFamily: typography.fontFamily.bold }]}>Guest User</Text>
        <Text style={[styles.joinDate, { color: colors.text.secondary }]}>Joined Today</Text>
      </View>

      <Text style={[styles.sectionTitle, { color: colors.primary, fontFamily: typography.fontFamily.bold }]}>My Stats</Text>
      <View style={styles.statsGrid}>
        <View style={[styles.statCard, { backgroundColor: colors.surface, ...shadows.sm }]}>
          <Flame color="#FF6B6B" size={28} />
          <Text style={[styles.statValue, { color: colors.text.primary, fontFamily: typography.fontFamily.bold }]}>{streak}</Text>
          <Text style={[styles.statLabel, { color: colors.text.secondary }]}>Day Streak</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: colors.surface, ...shadows.sm }]}>
          <BookOpen color={colors.secondary} size={28} />
          <Text style={[styles.statValue, { color: colors.text.primary, fontFamily: typography.fontFamily.bold }]}>0</Text>
          <Text style={[styles.statLabel, { color: colors.text.secondary }]}>Surahs Read</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: colors.surface, ...shadows.sm }]}>
          <Trophy color="#4CAF50" size={28} />
          <Text style={[styles.statValue, { color: colors.text.primary, fontFamily: typography.fontFamily.bold }]}>0</Text>
          <Text style={[styles.statLabel, { color: colors.text.secondary }]}>Quizzes Won</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  profileHeader: {
    alignItems: 'center',
    padding: 24,
    borderRadius: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#187A76',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  name: {
    fontSize: 24,
    marginBottom: 4,
  },
  joinDate: {
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 20,
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  statValue: {
    fontSize: 20,
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
  },
});
