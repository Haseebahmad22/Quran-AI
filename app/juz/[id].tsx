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

export default function JuzDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [playingAyah, setPlayingAyah] = useState<number | null>(null);
  
  const player = useAudioPlayer(null);
  const { addBookmark, removeBookmark, isBookmarked } = useBookmarksStore();
  const { reciter, translation } = useSettingsStore();

  const { data: juz, isLoading, error } = useQuery({
    queryKey: ['juz', id, translation, reciter],
    queryFn: () => quranApi.getJuz(Number(id), translation, reciter),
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
    const bookmarked = isBookmarked(item.surah.number, item.numberInSurah);
    if (bookmarked) {
      removeBookmark(item.surah.number, item.numberInSurah);
    } else {
      addBookmark({
        surahNumber: item.surah.number,
        surahName: item.surah.englishName,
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

  if (error || !juz) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Failed to load Juz.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: `Juz ${id}` }} />
      <FlatList
        data={juz.ayahs}
        keyExtractor={(item) => item.number.toString()}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <VerseCard
            surahName={item.surah.englishName}
            surahNumber={item.surah.number}
            ayahNumber={item.numberInSurah}
            textAr={item.text}
            translation={item.translation || ''}
            onPlay={item.audio ? () => playAudio(item.audio!, item.numberInSurah) : undefined}
            onBookmark={() => handleBookmarkToggle(item)}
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
