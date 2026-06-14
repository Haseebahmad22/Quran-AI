import React from 'react';
import { StyleSheet, Text, View, ScrollView, Image, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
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

export default function StoryDetailScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();

  const { data: story, isLoading, error } = useQuery({
    queryKey: ['story', slug],
    queryFn: async () => {
      const { data } = await contentService.getStoryBySlug(slug as string);
      return data;
    },
    enabled: !!slug,
  });

  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  if (error || !story) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Story not found.</Text>
      </View>
    );
  }

  const imageSource = storyImages[story.slug] || storyImages['adam-garden']; // fallback

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: story.title, headerBackTitle: 'Back' }} />
      
      <Image source={imageSource} style={styles.heroImage} resizeMode="cover" />
      
      <View style={styles.textContainer}>
        <Text style={styles.title}>{story.title}</Text>
        
        {/* Render references as styled badges */}
        {story.related_refs && Array.isArray(story.related_refs) && story.related_refs.length > 0 && (
          <View style={styles.refsContainer}>
            {(story.related_refs as Array<{surah: number, startAyah: number, endAyah: number}>).map((ref, idx) => (
              <View key={idx} style={styles.refBadge}>
                <Text style={styles.refText}>Surah {ref.surah}:{ref.startAyah}-{ref.endAyah}</Text>
              </View>
            ))}
          </View>
        )}

        <View style={styles.divider} />
        
        <Text style={styles.bodyText}>{story.body}</Text>
      </View>
    </ScrollView>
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
  heroImage: {
    width: '100%',
    height: 250,
  },
  textContainer: {
    padding: theme.spacing.xl,
    backgroundColor: theme.colors.surface,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -30,
    minHeight: 500,
  },
  title: {
    fontSize: theme.typography.fontSize.xxl,
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.colors.primary,
    marginBottom: theme.spacing.sm,
  },
  refsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: theme.spacing.md,
  },
  refBadge: {
    backgroundColor: theme.colors.surfaceAlt,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: theme.borderRadius.full,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)', // gold tint
  },
  refText: {
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.secondary,
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginBottom: theme.spacing.lg,
  },
  bodyText: {
    fontSize: theme.typography.fontSize.md,
    lineHeight: 28,
    color: theme.colors.text.primary,
    fontFamily: theme.typography.fontFamily.regular,
  },
  errorText: {
    color: theme.colors.error,
    fontSize: theme.typography.fontSize.md,
  },
  content: {
    paddingBottom: 40,
  }
});
