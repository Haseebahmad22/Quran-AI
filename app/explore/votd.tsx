import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { contentService } from '../../src/services/contentService';
import { quranApi } from '../../src/services/quranApi';
import { useSettingsStore } from '../../src/store/settingsStore';
import { useTheme } from '../../src/theme';
import { MessageCircle, Sparkles } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function VerseOfTheDayScreen() {
  const router = useRouter();
  const { translation, reciter } = useSettingsStore();
  const { colors, typography, spacing, borderRadius, shadows } = useTheme();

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

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.pageTitle, { color: colors.text.primary, fontFamily: typography.fontFamily.bold }]}>Daily Inspiration</Text>
        
        <LinearGradient
          colors={['#1C1F24', '#24282D']}
          style={[styles.heroCard, { ...shadows.lg, borderRadius: borderRadius.xl, borderColor: 'rgba(255,255,255,0.05)', borderWidth: 1 }]}
        >
          {isLoadingVotd || !votdAyah ? (
            <View style={{ padding: 60, alignItems: 'center' }}>
              <ActivityIndicator color="white" />
              <Text style={{ color: 'white', marginTop: 16 }}>Loading Verse...</Text>
            </View>
          ) : (
            <>
              <View style={styles.heroHeader}>
                <View style={styles.referenceBadge}>
                  <Text style={styles.referenceText}>{votdSurah?.englishName} {votdSurah?.number}:{votdAyah.numberInSurah}</Text>
                </View>
                <TouchableOpacity onPress={() => router.push('/chat')} style={styles.chatIconBtn}>
                  <MessageCircle size={20} color={colors.secondary} />
                </TouchableOpacity>
              </View>

              <Text style={[styles.arabicText, { color: colors.text.arabic, fontFamily: typography.fontFamily.arabic }]}>
                {votdAyah.text}
              </Text>

              <View style={styles.divider} />

              <Text style={styles.translationText}>
                "{votdAyah.translation}"
              </Text>
            </>
          )}
        </LinearGradient>

        {!isLoadingVotd && votdMeta?.reflection && (
          <View style={[styles.reflectionCard, { backgroundColor: colors.surface, borderColor: 'rgba(255,255,255,0.05)', borderWidth: 1, borderRadius: borderRadius.xl, ...shadows.sm }]}>
            <View style={styles.reflectionHeader}>
              <View style={[styles.iconBox, { backgroundColor: 'rgba(212, 175, 55, 0.15)' }]}>
                <Sparkles size={20} color={colors.secondary} />
              </View>
              <Text style={[styles.reflectionTitle, { color: colors.text.primary, fontFamily: typography.fontFamily.bold }]}>Reflection</Text>
            </View>
            <Text style={[styles.reflectionText, { color: colors.text.secondary }]}>
              {votdMeta.reflection}
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, paddingTop: 60, paddingBottom: 60 },
  pageTitle: {
    fontSize: 32,
    marginBottom: 24,
  },
  
  // Hero
  heroCard: {
    padding: 32,
    marginBottom: 24,
  },
  heroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },
  referenceBadge: {
    backgroundColor: 'rgba(0,0,0,0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  referenceText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  chatIconBtn: {
    width: 40,
    height: 40,
    backgroundColor: 'white',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arabicText: {
    color: 'white',
    fontSize: 28,
    lineHeight: 46,
    textAlign: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginVertical: 24,
    width: '50%',
    alignSelf: 'center',
  },
  translationText: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 18,
    lineHeight: 28,
    textAlign: 'center',
    fontStyle: 'italic',
  },

  // Reflection
  reflectionCard: {
    padding: 24,
  },
  reflectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  reflectionTitle: {
    fontSize: 20,
  },
  reflectionText: {
    fontSize: 16,
    lineHeight: 26,
  },
});
