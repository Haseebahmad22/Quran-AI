import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, ActivityIndicator, TouchableOpacity, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { Search } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { quranApi } from '../../src/services/quranApi';
import { theme } from '../../src/theme';

export default function QuranScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'surah' | 'juz'>('surah');

  const { data: surahs, isLoading, error } = useQuery({
    queryKey: ['surahs'],
    queryFn: quranApi.getSurahs,
  });

  const filteredSurahs = surahs?.filter((surah: any) => 
    surah.englishName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    surah.name.includes(searchQuery)
  );

  const juzList = Array.from({ length: 30 }, (_, i) => i + 1);

  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Failed to load content.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.searchContainer}>
          <Search color={theme.colors.text.secondary} size={20} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder={activeTab === 'surah' ? "Search Surahs..." : "Search..."}
            placeholderTextColor={theme.colors.text.secondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <View style={styles.tabsContainer}>
          <TouchableOpacity 
            style={[styles.tabButton, activeTab === 'surah' && styles.tabButtonActive]}
            onPress={() => setActiveTab('surah')}
          >
            <Text style={[styles.tabText, activeTab === 'surah' && styles.tabTextActive]}>Surah</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tabButton, activeTab === 'juz' && styles.tabButtonActive]}
            onPress={() => setActiveTab('juz')}
          >
            <Text style={[styles.tabText, activeTab === 'juz' && styles.tabTextActive]}>Juz</Text>
          </TouchableOpacity>
        </View>
      </View>

      {activeTab === 'surah' ? (
        <FlatList
          data={filteredSurahs}
          keyExtractor={(item) => item.number.toString()}
          contentContainerStyle={styles.listContainer}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={styles.surahCard}
              onPress={() => router.push(`/surah/${item.number}`)}
            >
              <View style={styles.surahNumberContainer}>
                <LinearGradient
                  colors={[theme.colors.secondary, '#9D8B2A']}
                  style={styles.surahNumberBadge}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Text style={styles.surahNumber}>{item.number}</Text>
                </LinearGradient>
              </View>
              <View style={styles.surahInfo}>
                <Text style={styles.surahName}>{item.englishName}</Text>
                <Text style={styles.surahTranslation}>{item.englishNameTranslation} • {item.numberOfAyahs} Ayahs</Text>
              </View>
              <View style={styles.surahArabicContainer}>
                <Text style={styles.surahNameArabic}>{item.name}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      ) : (
        <FlatList
          data={juzList}
          keyExtractor={(item) => item.toString()}
          contentContainerStyle={styles.listContainer}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={styles.surahCard}
              onPress={() => router.push(`/juz/${item}` as any)}
            >
              <View style={styles.surahNumberContainer}>
                <LinearGradient
                  colors={[theme.colors.primary, '#187A76']}
                  style={styles.surahNumberBadge}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Text style={styles.surahNumber}>{item}</Text>
                </LinearGradient>
              </View>
              <View style={styles.surahInfo}>
                <Text style={styles.surahName}>Juz {item}</Text>
              </View>
            </TouchableOpacity>
          )}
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
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
  },
  header: {
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: theme.spacing.md,
    height: 44,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)',
  },
  searchIcon: {
    marginRight: theme.spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text.primary,
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.md,
    padding: 2,
  },
  tabButton: {
    flex: 1,
    paddingVertical: theme.spacing.sm,
    alignItems: 'center',
    borderRadius: theme.borderRadius.sm,
  },
  tabButtonActive: {
    backgroundColor: theme.colors.surface,
    ...theme.shadows.sm,
  },
  tabText: {
    color: theme.colors.text.secondary,
    fontWeight: '600',
    fontSize: theme.typography.fontSize.sm,
  },
  tabTextActive: {
    color: theme.colors.primary,
  },
  listContainer: {
    padding: theme.spacing.md,
  },
  surahCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.sm,
    borderLeftWidth: 3,
    borderLeftColor: theme.colors.primary,
    ...theme.shadows.sm,
  },
  surahNumberContainer: {
    marginRight: theme.spacing.md,
  },
  surahNumberBadge: {
    width: 40,
    height: 40,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '45deg' }],
  },
  surahNumber: {
    fontSize: theme.typography.fontSize.md,
    fontWeight: 'bold',
    color: theme.colors.primaryDark,
    transform: [{ rotate: '-45deg' }],
  },
  surahInfo: {
    flex: 1,
  },
  surahName: {
    fontSize: theme.typography.fontSize.md,
    fontWeight: 'bold',
    color: theme.colors.text.primary,
    marginBottom: 4,
  },
  surahTranslation: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
  },
  surahArabicContainer: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  surahNameArabic: {
    fontSize: theme.typography.fontSize.xl,
    fontFamily: theme.typography.fontFamily.arabic,
    color: theme.colors.primary,
  },
  errorText: {
    color: theme.colors.error,
    fontSize: theme.typography.fontSize.md,
  },
});
