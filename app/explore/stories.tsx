import React from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, ActivityIndicator, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { contentService } from '../../src/services/contentService';
import { theme } from '../../src/theme';

const storyImages: Record<string, any> = {
  'adam-garden': require('../../assets/stories/adam-garden.png'),
  'nuh-ark': require('../../assets/stories/nuh-ark.png'),
  'yusuf-brothers': require('../../assets/stories/yusuf-brothers.png'),
  'musa-pharaoh': require('../../assets/stories/musa-pharaoh.png'),
  'musa-khidr': require('../../assets/stories/musa-khidr.png'),
  'ashab-kahf': require('../../assets/stories/ashab-kahf.png'),
  'maryam-birth': require('../../assets/stories/maryam-birth.png'),
  'sulaiman-sheba': require('../../assets/stories/sulaiman-sheba.png'),
  'ashab-fil': require('../../assets/stories/ashab-fil.png'),
  'ibrahim-idols': require('../../assets/stories/ibrahim-idols.png'),
};

export default function StoriesScreen() {
  const router = useRouter();

  const { data: stories, isLoading } = useQuery({
    queryKey: ['stories'],
    queryFn: async () => {
      const { data } = await contentService.getStories();
      return data || [];
    }
  });

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <Text style={styles.headerTitle}>Stories of the Qur'an</Text>
      <Text style={styles.headerSubtitle}>Discover timeless lessons and wisdom from the Prophets and righteous people.</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {isLoading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
        </View>
      ) : (
        <FlatList
          data={stories}
          keyExtractor={(item) => item.slug}
          numColumns={2}
          ListHeaderComponent={renderHeader}
          contentContainerStyle={styles.content}
          columnWrapperStyle={styles.row}
          renderItem={({ item }) => {
            const imageSource = storyImages[item.slug] || storyImages['adam-garden'];
            return (
              <TouchableOpacity 
                style={styles.storyCard}
                onPress={() => router.push(`/stories/${item.slug}` as any)}
              >
                <Image source={imageSource} style={styles.storyImage} resizeMode="cover" />
                <View style={styles.storyContent}>
                  <Text style={styles.storyTitle} numberOfLines={2}>{item.title}</Text>
                </View>
              </TouchableOpacity>
            );
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.md,
    paddingBottom: theme.spacing.xl,
  },
  headerContainer: {
    marginBottom: theme.spacing.lg,
  },
  headerTitle: {
    fontSize: theme.typography.fontSize.xxl,
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.colors.primary,
    marginTop: theme.spacing.md,
  },
  headerSubtitle: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text.secondary,
    lineHeight: 24,
    marginTop: theme.spacing.sm,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  row: {
    justifyContent: 'space-between',
  },
  storyCard: {
    width: '48%',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.md,
    overflow: 'hidden',
    ...theme.shadows.md,
  },
  storyImage: {
    width: '100%',
    height: 140,
  },
  storyContent: {
    padding: theme.spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  storyTitle: {
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.colors.text.primary,
    textAlign: 'center',
  },
});
