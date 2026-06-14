import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { useAudioPlayer } from 'expo-audio';
import { quranApi } from '../../src/services/quranApi';
import { VerseCard } from '../../src/components/ui/VerseCard';
import { theme } from '../../src/theme';
import { useBookmarksStore } from '../../src/store/bookmarksStore';
import { useSettingsStore } from '../../src/store/settingsStore';

export default function SurahDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [playingAyah, setPlayingAyah] = useState<number | null>(null);
  
  const player = useAudioPlayer(null);
  const { addBookmark, removeBookmark, isBookmarked } = useBookmarksStore();
  const { reciter, translation } = useSettingsStore();

  const { data: surah, isLoading, error } = useQuery({
    queryKey: ['surah', id, translation, reciter],
    queryFn: () => quranApi.getSurah(Number(id), translation, reciter),
    enabled: !!id,
  });

  async function playAudio(url: string, ayahNumber: number) {
    try {
      setPlayingAyah(ayahNumber);
      player.replace(url);
      player.play();
    } catch (err) {
      console.error('Error playing audio', err);
      setPlayingAyah(null);
    }
  }

  const handleBookmarkToggle = (item: any) => {
    const bookmarked = isBookmarked(surah!.number, item.numberInSurah);
    if (bookmarked) {
      removeBookmark(surah!.number, item.numberInSurah);
    } else {
      addBookmark({
        surahNumber: surah!.number,
        surahName: surah!.englishName,
        ayahNumber: item.numberInSurah,
        textAr: item.text,
        translation: item.translation || '',
      });
    }
  };

  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  if (error || !surah) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Failed to load Surah.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: surah.englishName }} />
      <FlatList
        data={surah.ayahs}
        keyExtractor={(item) => item.number.toString()}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <VerseCard
            surahName={surah.englishName}
            surahNumber={surah.number}
            ayahNumber={item.numberInSurah}
            textAr={item.text}
            translation={item.translation || ''}
            onPlay={item.audio ? () => playAudio(item.audio!, item.numberInSurah) : undefined}
            onBookmark={() => handleBookmarkToggle(item)}
            isBookmarked={isBookmarked(surah.number, item.numberInSurah)}
            isListMode={true}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
  },
  listContainer: {
    padding: theme.spacing.md,
  },
  errorText: {
    color: theme.colors.error,
    fontSize: theme.typography.fontSize.md,
  },
});
