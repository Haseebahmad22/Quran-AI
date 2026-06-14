import React from 'react';
import { StyleSheet, Text, View, ScrollView, Image } from 'react-native';
import { Stack } from 'expo-router';
import { Compass, MapPin } from 'lucide-react-native';
import { useTheme } from '../../src/theme';
import { LinearGradient } from 'expo-linear-gradient';

export default function QiblaScreen() {
  const { colors, typography, spacing, borderRadius, shadows } = useTheme();

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <Text style={[styles.pageTitle, { color: colors.text.primary, fontFamily: typography.fontFamily.bold }]}>Qibla Finder</Text>
      <Text style={[styles.pageSubtitle, { color: colors.text.secondary }]}>Point your device to find the direction of the Kaaba.</Text>

      <View style={styles.compassSection}>
        <LinearGradient
          colors={['#D4AF37', '#9D8B2A']}
          style={[styles.compassOuterRing, { ...shadows.lg }]}
        >
          <View style={[styles.compassInnerRing, { backgroundColor: colors.surface }]}>
            {/* Compass Marker */}
            <View style={styles.northMarker}>
              <Text style={[styles.markerText, { color: '#D4AF37', fontWeight: 'bold' }]}>N</Text>
            </View>

            {/* Glowing Center Compass */}
            <View style={[styles.glowingCenter, { backgroundColor: 'rgba(212, 175, 55, 0.1)' }]}>
              <Compass color="#D4AF37" size={140} strokeWidth={1} style={{ transform: [{ rotate: '45deg' }] }} />
            </View>
            
            <View style={styles.kaabaMarker}>
              <Text style={{ fontSize: 24 }}>🕋</Text>
            </View>
          </View>
        </LinearGradient>
      </View>

      <View style={styles.statsContainer}>
        <View style={[styles.statBox, { backgroundColor: colors.surface, borderRadius: borderRadius.xl, borderColor: 'rgba(255,255,255,0.05)', borderWidth: 1 }]}>
          <Text style={[styles.statLabel, { color: colors.text.secondary }]}>Direction</Text>
          <Text style={[styles.statValue, { color: colors.text.primary, fontFamily: typography.fontFamily.bold }]}>258° SW</Text>
        </View>
        <View style={[styles.statBox, { backgroundColor: colors.surface, borderRadius: borderRadius.xl, borderColor: 'rgba(255,255,255,0.05)', borderWidth: 1 }]}>
          <Text style={[styles.statLabel, { color: colors.text.secondary }]}>Distance</Text>
          <Text style={[styles.statValue, { color: colors.text.primary, fontFamily: typography.fontFamily.bold }]}>~4,200 km</Text>
        </View>
      </View>

      <LinearGradient
        colors={['#1C1F24', '#24282D']}
        style={[styles.infoCard, { borderRadius: borderRadius.xl, ...shadows.md, borderColor: 'rgba(255,255,255,0.05)', borderWidth: 1 }]}
      >
        <View style={styles.infoHeader}>
          <MapPin color={colors.secondary} size={24} />
          <Text style={[styles.infoTitle, { color: colors.text.primary, fontFamily: typography.fontFamily.bold }]}>The Sacred Mosque</Text>
        </View>
        <Text style={[styles.infoText, { color: colors.text.secondary }]}>
          "So turn your face toward al-Masjid al-Haram. And wherever you [believers] are, turn your faces toward it [in prayer]." 
          {'\n\n'}— Surah Al-Baqarah 2:144
        </Text>
      </LinearGradient>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 24, paddingTop: 60, paddingBottom: 60 },
  pageTitle: { fontSize: 32, marginBottom: 8 },
  pageSubtitle: { fontSize: 16, marginBottom: 40 },
  
  compassSection: {
    alignItems: 'center',
    marginBottom: 40,
    marginTop: 20,
  },
  compassOuterRing: {
    width: 320,
    height: 320,
    borderRadius: 160,
    padding: 3, // Border thickness
    justifyContent: 'center',
    alignItems: 'center',
  },
  compassInnerRing: {
    width: '100%',
    height: '100%',
    borderRadius: 160,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  northMarker: {
    position: 'absolute',
    top: 20,
  },
  markerText: {
    fontSize: 24,
  },
  kaabaMarker: {
    position: 'absolute',
    top: 60,
    right: 50,
  },
  glowingCenter: {
    width: 200,
    height: 200,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },

  statsContainer: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 32,
  },
  statBox: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 14,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
  },

  infoCard: {
    padding: 24,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  infoTitle: {
    fontSize: 20,
  },
  infoText: {
    fontSize: 15,
    lineHeight: 24,
    fontStyle: 'italic',
  },
});
