import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Vibration, ScrollView } from 'react-native';
import { useTheme } from '../../src/theme';
import { RotateCcw, BookOpen } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

const DHIKR_LIST = [
  { arabic: 'سُبْحَانَ ٱللَّٰهِ', english: 'SubhanAllah', meaning: 'Glory be to Allah', count: 33 },
  { arabic: 'ٱلْحَمْدُ لِلَّٰهِ', english: 'Alhamdulillah', meaning: 'Praise be to Allah', count: 33 },
  { arabic: 'ٱللَّٰهُ أَكْبَرُ', english: 'Allahu Akbar', meaning: 'Allah is the Greatest', count: 34 },
  { arabic: 'أَسْتَغْفِرُ ٱللَّٰهَ', english: 'Astaghfirullah', meaning: 'I seek forgiveness from Allah', count: 100 },
];

export default function TasbihScreen() {
  const { colors, typography, shadows, borderRadius } = useTheme();
  const [count, setCount] = useState(0);
  const [activeDhikrIndex, setActiveDhikrIndex] = useState(0);

  const activeDhikr = DHIKR_LIST[activeDhikrIndex];

  const increment = () => {
    Vibration.vibrate(50);
    setCount(c => c + 1);
  };

  const reset = () => {
    Vibration.vibrate(100);
    setCount(0);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text.primary, fontFamily: typography.fontFamily.bold }]}>Tasbih Counter</Text>
        <TouchableOpacity onPress={reset} style={[styles.resetBtn, { backgroundColor: colors.surface }]}>
          <RotateCcw color={colors.text.secondary} size={20} />
        </TouchableOpacity>
      </View>

      {/* Dhikr Selector */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.selectorScroll} contentContainerStyle={styles.selectorContent}>
        {DHIKR_LIST.map((dhikr, index) => {
          const isActive = index === activeDhikrIndex;
          return (
            <TouchableOpacity 
              key={index} 
              onPress={() => { setActiveDhikrIndex(index); setCount(0); }}
              style={[
                styles.selectorPill, 
                { backgroundColor: isActive ? colors.secondary : colors.surface },
                isActive && shadows.sm
              ]}
            >
              <Text style={[styles.selectorPillText, { color: isActive ? '#000' : colors.text.secondary, fontWeight: isActive ? 'bold' : 'normal' }]}>
                {dhikr.english}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Active Dhikr Display */}
      <View style={styles.activeDhikrBox}>
        <Text 
          numberOfLines={1} 
          adjustsFontSizeToFit 
          style={[styles.activeDhikrArabic, { color: colors.text.arabic, fontFamily: typography.fontFamily.arabic }]}
        >
          {activeDhikr.arabic}
        </Text>
        <Text style={[styles.activeDhikrMeaning, { color: colors.text.secondary }]}>{activeDhikr.meaning}</Text>
        <View style={[styles.targetBadge, { backgroundColor: 'rgba(255,255,255,0.05)' }]}>
          <Text style={[styles.targetBadgeText, { color: colors.text.primary }]}>Target: {activeDhikr.count}</Text>
        </View>
      </View>

      <View style={styles.center}>
        <TouchableOpacity 
          activeOpacity={0.8}
          onPress={increment}
          style={[styles.circleOuter, { borderColor: count >= activeDhikr.count ? colors.secondary : `${colors.secondary}30` }]}
        >
          <LinearGradient
            colors={count >= activeDhikr.count ? ['#0F8C4A', '#0B6635'] : [colors.surface, colors.surface]}
            style={[styles.circleInner, { ...shadows.lg }]}
          >
            <Text style={[styles.countText, { color: count >= activeDhikr.count ? '#FFF' : colors.secondary, fontFamily: typography.fontFamily.bold }]}>
              {count}
            </Text>
            <Text style={[styles.tapText, { color: count >= activeDhikr.count ? 'rgba(255,255,255,0.8)' : colors.text.secondary }]}>Tap to count</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Hadith Section */}
      <View style={[styles.hadithCard, { backgroundColor: colors.surface, borderRadius: borderRadius.xl, ...shadows.sm }]}>
        <View style={styles.hadithHeader}>
          <BookOpen color={colors.secondary} size={20} />
          <Text style={[styles.hadithTitle, { color: colors.text.primary, fontFamily: typography.fontFamily.bold }]}>Virtue of Dhikr</Text>
        </View>
        <Text style={[styles.hadithText, { color: colors.text.secondary }]}>
          "There are two statements that are light for the tongue to remember, heavy in the Scales and are dear to the Merciful: 'Subhan-Allahi wa bihamdihi, Subhan-Allahil-Azim' (Glory be to Allah and His is the praise, and Allah, the Greatest is free from imperfection)."
        </Text>
        <Text style={[styles.hadithSource, { color: colors.secondary }]}>— Sahih al-Bukhari</Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingBottom: 60 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
    paddingTop: 60,
  },
  title: { fontSize: 24 },
  resetBtn: {
    padding: 12,
    borderRadius: 20,
  },

  // Selector
  selectorScroll: {
    flexGrow: 0,
    marginBottom: 24,
  },
  selectorContent: {
    paddingHorizontal: 24,
    gap: 12,
  },
  selectorPill: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
  },
  selectorPillText: {
    fontSize: 16,
  },

  // Active Dhikr
  activeDhikrBox: {
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 40,
    width: '100%',
  },
  activeDhikrArabic: {
    fontSize: 40,
    marginBottom: 8,
    textAlign: 'center',
    width: '100%',
  },
  activeDhikrMeaning: {
    fontSize: 16,
    marginBottom: 16,
    fontStyle: 'italic',
  },
  targetBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
  },
  targetBadgeText: {
    fontSize: 14,
    fontWeight: 'bold',
  },

  // Counter
  center: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 48,
  },
  circleOuter: {
    width: 280,
    height: 280,
    borderRadius: 140,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  circleInner: {
    width: '100%',
    height: '100%',
    borderRadius: 120,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  countText: {
    fontSize: 72,
    marginBottom: 8,
  },
  tapText: {
    fontSize: 16,
  },

  // Hadith
  hadithCard: {
    marginHorizontal: 24,
    padding: 24,
    borderColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
  },
  hadithHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  hadithTitle: {
    fontSize: 18,
  },
  hadithText: {
    fontSize: 15,
    lineHeight: 24,
    fontStyle: 'italic',
    marginBottom: 12,
  },
  hadithSource: {
    fontSize: 13,
    fontWeight: 'bold',
  },
});
