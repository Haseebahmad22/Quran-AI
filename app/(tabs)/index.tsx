import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { MessageCircle, Menu as MenuIcon, ArrowRight } from 'lucide-react-native';
import { useQuery } from '@tanstack/react-query';
import { contentService } from '../../src/services/contentService';
import { quranApi } from '../../src/services/quranApi';
import { useSettingsStore } from '../../src/store/settingsStore';
import { useStudyStore } from '../../src/store/studyStore';
import { useTheme } from '../../src/theme';

import { usePrayerCountdown } from '../../src/hooks/usePrayerCountdown';

export default function HomeScreen() {
  const router = useRouter();
  const { translation, reciter } = useSettingsStore();
  const { activePlan } = useStudyStore();
  const { colors, typography, shadows } = useTheme();
  
  const prayerData = usePrayerCountdown();

  const { data: votdMeta, isLoading: isLoadingVotd } = useQuery({
    queryKey: ['votd'],
    queryFn: async () => {
      const { data } = await contentService.getVerseOfTheDay();
      return data;
    }
  });

  const { data: votdSurah } = useQuery({
    queryKey: ['surah', votdMeta?.surah_number, translation, reciter],
    queryFn: () => quranApi.getSurah(votdMeta!.surah_number, translation, reciter),
    enabled: !!votdMeta?.surah_number,
  });

  const votdAyah = votdSurah?.ayahs.find(a => a.numberInSurah === votdMeta?.ayah_number);

  const quickActions = [
    { id: 'quran', title: 'Quran', emoji: '📖', route: '/quran' },
    { id: 'azkar', title: 'Azkar', emoji: '🤲', route: '/explore/azkar' },
    { id: 'quiz', title: 'Quiz', emoji: '🏆', route: '/explore/quiz' },
    { id: 'bookmarks', title: 'Bookmarks', emoji: '🔖', route: '/menu/bookmarks' },
    { id: 'tasbih', title: 'Tasbih', emoji: '📿', route: '/explore/tasbih' },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
      <View style={styles.homeHeader}>
        <View>
          <Text style={[styles.appTitle, { color: colors.text.primary, fontFamily: typography.fontFamily.bold }]}>Salam,</Text>
          <Text style={[styles.appSubtitle, { color: colors.text.secondary }]}>What would you like to do today?</Text>
        </View>
      </View>

      {/* Hero Prayer Card (As in Reference Image) */}
      <TouchableOpacity activeOpacity={0.9} onPress={() => router.push('/explore/prayer')}>
        <LinearGradient
          colors={['#00C853', '#009624']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.prayerHeroCard, { ...shadows.lg, overflow: 'hidden' }]}
        >
          {/* Background Mosque */}
          <View style={styles.prayerHeroMosqueBg}>
            <Text style={{ fontSize: 180, opacity: 0.15, transform: [{ scale: 1.2 }] }}>🕌</Text>
          </View>

          <View style={{ zIndex: 1 }}>
            <Text style={styles.prayerHeroTitle}>{prayerData.nextPrayerName} {prayerData.nextPrayerEmoji}</Text>
            <Text style={styles.prayerHeroTime}>{prayerData.timeText} <Text style={{ fontSize: 24 }}>{prayerData.timePeriod}</Text></Text>
            <Text style={styles.prayerHeroCountdown}>Next prayer in {prayerData.countdownStr}</Text>
            
            <View style={styles.prayerHeroFooter}>
              <Text style={styles.prayerHeroFooterText}>Tap to view more prayer times</Text>
              <View style={styles.prayerHeroArrowBox}>
                <ArrowRight color="#FFFFFF" size={16} />
              </View>
            </View>
          </View>
        </LinearGradient>
      </TouchableOpacity>

      {/* Quick Actions Row (With Emojis) */}
      <View style={styles.quickActionsScroll}>
        {quickActions.map((action) => (
          <TouchableOpacity 
            key={action.id} 
            style={styles.quickActionItem}
            onPress={() => router.push(action.route as any)}
            activeOpacity={0.7}
          >
            <View style={styles.quickActionIconBox}>
              <Text style={{ fontSize: 32 }}>{action.emoji}</Text>
            </View>
            <Text 
              style={[styles.quickActionTitle, { color: colors.text.primary }]}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              {action.title}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Feature Grid (As in Reference Image) */}
      <View style={styles.featureGrid}>
        {/* Left Large Column */}
        <View style={styles.gridColumnLeft}>
          <TouchableOpacity activeOpacity={0.9} onPress={() => router.push('/plan')} style={{ flex: 1 }}>
            <LinearGradient
              colors={['#0F8C4A', '#0B6635']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.featureCardLarge, { ...shadows.md }]}
            >
              <Text style={styles.featureCardTitle}>{activePlan ? 'Continue Study\nPlan' : 'Create Study\nPlan'}</Text>
              
              <View style={styles.featureCardLargeBottom}>
                <View style={styles.goButtonBox}>
                  <Text style={styles.goButtonText}>Go 〉</Text>
                </View>
                <Text style={{ fontSize: 48, alignSelf: 'flex-end', marginLeft: 'auto' }}>🗓️</Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Right Stacked Column */}
        <View style={styles.gridColumnRight}>
          <TouchableOpacity activeOpacity={0.9} onPress={() => router.push('/explore/qibla')}>
            <LinearGradient
              colors={['#0F8C4A', '#0B6635']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.featureCardSmall, { ...shadows.md }]}
            >
              <Text style={styles.featureCardSmallTitle}>Qibla Finder</Text>
              <View style={styles.featureCardSmallRow}>
                <View style={styles.goButtonBox}>
                  <Text style={styles.goButtonText}>Go 〉</Text>
                </View>
                <Text style={{ fontSize: 36 }}>🧭</Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.9} onPress={() => router.push('/explore/votd')}>
            <LinearGradient
              colors={['#0F8C4A', '#0B6635']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.featureCardSmall, { ...shadows.md }]}
            >
              <Text style={styles.featureCardSmallTitle}>Daily Verse</Text>
              <View style={styles.featureCardSmallRow}>
                <View style={styles.goButtonBox}>
                  <Text style={styles.goButtonText}>Go 〉</Text>
                </View>
                <Text style={{ fontSize: 36 }}>🌟</Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingTop: 40,
    paddingBottom: 100,
  },
  homeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },
  appTitle: {
    fontSize: 28,
    marginBottom: 4,
  },
  appSubtitle: {
    fontSize: 15,
  },
  headerIconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  // Prayer Hero
  prayerHeroCard: {
    borderRadius: 24,
    padding: 24,
    marginBottom: 32,
    minHeight: 180,
    position: 'relative',
  },
  prayerHeroMosqueBg: {
    position: 'absolute',
    right: -20,
    bottom: -60,
    zIndex: 0,
  },
  prayerHeroTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 4,
  },
  prayerHeroTime: {
    color: '#FFFFFF',
    fontSize: 56,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  prayerHeroCountdown: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 16,
    marginBottom: 32,
  },
  prayerHeroFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  prayerHeroFooterText: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 14,
    fontWeight: '500',
  },
  prayerHeroArrowBox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Quick Actions (Emojis)
  quickActionsScroll: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
    paddingHorizontal: 4,
  },
  quickActionItem: {
    alignItems: 'center',
    width: 66,
  },
  quickActionIconBox: {
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  quickActionTitle: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },

  // Feature Grid
  featureGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  gridColumnLeft: {
    flex: 1,
  },
  gridColumnRight: {
    flex: 1,
    gap: 12,
  },
  featureCardLarge: {
    flex: 1,
    borderRadius: 20,
    padding: 20,
    minHeight: 220,
  },
  featureCardTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    lineHeight: 28,
  },
  featureCardLargeBottom: {
    marginTop: 'auto',
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  featureCardSmall: {
    borderRadius: 20,
    padding: 16,
    minHeight: 104,
  },
  featureCardSmallTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  featureCardSmallRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 'auto',
  },
  goButtonBox: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  goButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },

});
