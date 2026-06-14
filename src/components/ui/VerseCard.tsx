import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Play, Bookmark, MessageCircle } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../../theme';

interface VerseCardProps {
  surahName: string;
  surahNumber: number;
  ayahNumber: number;
  textAr: string;
  translation: string;
  onPlay?: () => void;
  onBookmark?: () => void;
  onAsk?: () => void;
  isListMode?: boolean;
  isBookmarked?: boolean;
}

export function VerseCard({
  surahName,
  surahNumber,
  ayahNumber,
  textAr,
  translation,
  onPlay,
  onBookmark,
  onAsk,
  isListMode,
  isBookmarked,
}: VerseCardProps) {

  const content = (
    <>
      <View style={styles.header}>
        <View style={styles.referenceBadge}>
          <Text style={styles.reference}>{surahName} {surahNumber}:{ayahNumber}</Text>
        </View>
        <View style={styles.actions}>
          {onAsk && (
            <TouchableOpacity onPress={onAsk} style={styles.iconButton}>
              <MessageCircle size={22} color={theme.colors.accent} />
            </TouchableOpacity>
          )}
          {onBookmark && (
            <TouchableOpacity onPress={onBookmark} style={styles.iconButton}>
              <Bookmark 
                size={22} 
                color={theme.colors.secondary} 
                fill={isBookmarked ? theme.colors.secondary : 'transparent'} 
              />
            </TouchableOpacity>
          )}
        </View>
      </View>
      
      <Text style={styles.arabicText}>{textAr}</Text>
      
      <View style={styles.divider} />
      
      <Text style={styles.translationText}>{translation}</Text>
      
      {onPlay && (
        <TouchableOpacity style={styles.playButtonWrapper} onPress={onPlay}>
          <LinearGradient
            colors={['#0F4C3A', '#187A76']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.playButtonGradient}
          >
            <Play size={18} color={theme.colors.secondary} fill={theme.colors.secondary} />
            <Text style={styles.playText}>Listen to Ayah</Text>
          </LinearGradient>
        </TouchableOpacity>
      )}
    </>
  );

  if (isListMode) {
    return (
      <View style={styles.listContainer}>
        {content}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[theme.colors.surface, theme.colors.surfaceAlt]}
        style={styles.cardGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {content}
      </LinearGradient>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    marginVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.xl,
    ...theme.shadows.md,
    backgroundColor: theme.colors.surface,
  },
  listContainer: {
    paddingVertical: theme.spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(212, 175, 55, 0.15)', // subtle gold divider
  },
  cardGradient: {
    padding: theme.spacing.xl,
    borderRadius: theme.borderRadius.xl,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.15)', // Very subtle gold border
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  referenceBadge: {
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 6,
    borderRadius: theme.borderRadius.full,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)',
  },
  reference: {
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.secondary,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  actions: {
    flexDirection: 'row',
  },
  iconButton: {
    marginLeft: theme.spacing.md,
    padding: 4,
  },
  arabicText: {
    fontSize: theme.typography.fontSize.arabicLarge,
    fontFamily: theme.typography.fontFamily.arabic,
    color: theme.colors.text.arabic,
    textAlign: 'center',
    lineHeight: theme.typography.fontSize.arabicLarge * 1.6,
    paddingVertical: theme.spacing.md,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(15, 76, 58, 0.1)', // subtle green line
    marginVertical: theme.spacing.md,
    width: '60%',
    alignSelf: 'center',
  },
  translationText: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text.secondary,
    lineHeight: 26,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  playButtonWrapper: {
    alignSelf: 'center',
    marginTop: theme.spacing.xl,
    borderRadius: theme.borderRadius.full,
    overflow: 'hidden',
    ...theme.shadows.sm,
  },
  playButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.lg,
  },
  playText: {
    color: theme.colors.secondary, // Gold
    marginLeft: theme.spacing.sm,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    fontSize: theme.typography.fontSize.xs,
    letterSpacing: 0.5,
  },
});
