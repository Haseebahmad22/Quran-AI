import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { Stack } from 'expo-router';
import { Check, Clock, Moon, Sun, Sunrise, Sunset } from 'lucide-react-native';
import { useTheme } from '../../src/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { usePrayerCountdown } from '../../src/hooks/usePrayerCountdown';

export default function PrayerTrackerScreen() {
  const { colors, typography, spacing, borderRadius, shadows } = useTheme();
  const [prayers, setPrayers] = useState({ fajr: false, dhuhr: true, asr: false, maghrib: false, isha: false });
  const prayerData = usePrayerCountdown();

  const togglePrayer = (key: keyof typeof prayers) => {
    setPrayers(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const PRAYER_TIMES = [
    { key: 'fajr', name: 'Fajr', time: '04:30 AM', icon: Sunrise },
    { key: 'dhuhr', name: 'Dhuhr', time: '01:15 PM', icon: Sun },
    { key: 'asr', name: 'Asr', time: '05:00 PM', icon: Sun },
    { key: 'maghrib', name: 'Maghrib', time: '07:45 PM', icon: Sunset },
    { key: 'isha', name: 'Isha', time: '09:15 PM', icon: Moon },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: 'Prayer Tracker' }} />
      
      {/* Hero Section */}
      <LinearGradient
        colors={['#1C2A39', '#121417']}
        style={[styles.heroCard, { borderRadius: borderRadius.xl, borderColor: 'rgba(255,255,255,0.05)', borderWidth: 1 }]}
      >
        <View style={styles.heroTop}>
          <Clock color={colors.secondary} size={24} />
          <Text style={[styles.heroDate, { color: colors.text.secondary }]}>{prayerData.currentDateStr}</Text>
        </View>
        <View style={styles.heroCenter}>
          <Text style={[styles.heroTitle, { color: colors.text.primary, fontFamily: typography.fontFamily.bold }]}>Next Prayer in</Text>
          <Text style={[styles.heroCountdown, { color: colors.secondary, fontFamily: typography.fontFamily.bold }]}>{prayerData.countdownShortStr}</Text>
          <Text style={[styles.heroNextPrayer, { color: colors.text.primary }]}>{prayerData.nextPrayerName} at {prayerData.timeFull}</Text>
        </View>
      </LinearGradient>

      {/* Timeline Section */}
      <Text style={[styles.sectionTitle, { color: colors.text.primary, fontFamily: typography.fontFamily.bold }]}>Today's Prayers</Text>
      
      <View style={styles.timelineContainer}>
        {PRAYER_TIMES.map((p, index) => {
          const isDone = prayers[p.key as keyof typeof prayers];
          const isLast = index === PRAYER_TIMES.length - 1;
          
          return (
            <View key={p.key} style={styles.timelineRow}>
              {/* Timeline Connector */}
              <View style={styles.timelineLeft}>
                <View style={[
                  styles.timelineDot, 
                  isDone ? { backgroundColor: colors.secondary, borderColor: colors.secondary } : { borderColor: 'rgba(255,255,255,0.2)' }
                ]}>
                  {isDone && <Check color="#000" size={14} strokeWidth={3} />}
                </View>
                {!isLast && <View style={[styles.timelineLine, isDone && { backgroundColor: colors.secondary }]} />}
              </View>

              {/* Prayer Card */}
              <TouchableOpacity 
                activeOpacity={0.7}
                style={[
                  styles.prayerCard, 
                  { backgroundColor: isDone ? 'rgba(212, 175, 55, 0.08)' : colors.surface },
                  isDone && { borderColor: 'rgba(212, 175, 55, 0.3)', borderWidth: 1 }
                ]}
                onPress={() => togglePrayer(p.key as keyof typeof prayers)}
              >
                <View style={styles.prayerInfo}>
                  <p.icon color={isDone ? colors.secondary : colors.text.secondary} size={24} />
                  <View style={styles.prayerTextContainer}>
                    <Text style={[styles.prayerName, { color: isDone ? colors.secondary : colors.text.primary, fontFamily: typography.fontFamily.bold }]}>{p.name}</Text>
                    <Text style={[styles.prayerTime, { color: colors.text.secondary }]}>{p.time}</Text>
                  </View>
                </View>
                
                <View style={[
                  styles.statusBadge, 
                  { backgroundColor: isDone ? colors.secondary : 'rgba(255,255,255,0.1)' }
                ]}>
                  <Text style={[styles.statusText, { color: isDone ? '#000' : colors.text.secondary, fontWeight: 'bold' }]}>
                    {isDone ? 'Completed' : 'Pending'}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 60 },
  
  // Hero
  heroCard: {
    padding: 24,
    marginBottom: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 10,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 8,
  },
  heroDate: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  heroCenter: {
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 16,
    marginBottom: 8,
  },
  heroCountdown: {
    fontSize: 48,
    marginBottom: 8,
    textShadowColor: 'rgba(212, 175, 55, 0.3)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 8,
  },
  heroNextPrayer: {
    fontSize: 18,
    opacity: 0.9,
  },

  // Timeline
  sectionTitle: {
    fontSize: 22,
    marginBottom: 20,
    marginLeft: 8,
  },
  timelineContainer: {
    paddingLeft: 8,
    paddingRight: 4,
  },
  timelineRow: {
    flexDirection: 'row',
    marginBottom: 0,
  },
  timelineLeft: {
    alignItems: 'center',
    width: 30,
    marginRight: 16,
  },
  timelineDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
    marginVertical: -2,
    zIndex: 1,
  },
  
  prayerCard: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderRadius: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  prayerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  prayerTextContainer: {
    marginLeft: 16,
  },
  prayerName: {
    fontSize: 18,
    marginBottom: 4,
  },
  prayerTime: {
    fontSize: 14,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
  },
});
