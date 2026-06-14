import React from 'react';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { theme } from '../../src/theme';
import { useBookmarksStore } from '../../src/store/bookmarksStore';
import { VerseCard } from '../../src/components/ui/VerseCard';

export default function BookmarksScreen() {
  const { bookmarks, removeBookmark } = useBookmarksStore();
  const router = useRouter();

  if (bookmarks.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.title}>No Bookmarks Yet</Text>
        <Text style={styles.subtitle}>Verses you save will appear here.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={bookmarks}
        keyExtractor={(item) => `${item.surahNumber}-${item.ayahNumber}`}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <VerseCard
            surahName={item.surahName}
            surahNumber={item.surahNumber}
            ayahNumber={item.ayahNumber}
            textAr={item.textAr}
            translation={item.translation}
            onAsk={() => router.push('/chat')}
            // Optional: provide a way to remove bookmark directly from here
            // onBookmark={() => removeBookmark(item.surahNumber, item.ayahNumber)}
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
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.background,
  },
  listContainer: {
    padding: theme.spacing.md,
  },
  title: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  subtitle: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text.secondary,
    marginTop: theme.spacing.sm,
  },
});
