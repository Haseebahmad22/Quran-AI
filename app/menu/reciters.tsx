import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Image } from 'react-native';
import { CheckCircle2, PlayCircle } from 'lucide-react-native';
import { useTheme } from '../../src/theme';
import { useSettingsStore, AVAILABLE_RECITERS } from '../../src/store/settingsStore';

export default function RecitersScreen() {
  const { reciter, setReciter } = useSettingsStore();
  const { colors, typography, spacing, borderRadius, shadows } = useTheme();

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
      <Text style={[styles.headerTitle, { color: colors.primary, fontFamily: typography.fontFamily.bold }]}>Audio Reciters</Text>
      <Text style={{ color: colors.text.secondary, marginBottom: 24, fontSize: 16 }}>Choose your preferred reciter for audio playback.</Text>
      
      <View style={styles.list}>
        {AVAILABLE_RECITERS.map((r, index) => {
          const isSelected = reciter === r.id;
          return (
            <TouchableOpacity 
              key={r.id} 
              activeOpacity={0.8}
              style={[
                styles.optionItem,
                { backgroundColor: colors.surface, ...shadows.sm, borderRadius: borderRadius.xl },
                isSelected ? { borderColor: colors.secondary, borderWidth: 2 } : { borderColor: 'rgba(255,255,255,0.05)', borderWidth: 1 }
              ]}
              onPress={() => setReciter(r.id)}
            >
              <View style={styles.optionLeftContent}>
                {r.image ? (
                  <Image source={r.image} style={[styles.reciterImage, isSelected && { borderColor: colors.secondary, borderWidth: 2 }]} />
                ) : (
                  <View style={[styles.reciterImageFallback, { backgroundColor: `${colors.primary}20`, borderColor: isSelected ? colors.secondary : 'transparent' }]}>
                    <Text style={[styles.reciterInitials, { color: isSelected ? colors.secondary : colors.primary }]}>
                      {r.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                    </Text>
                  </View>
                )}
                <View>
                  <Text style={[styles.optionText, { color: colors.text.primary }, isSelected && { color: colors.secondary, fontFamily: typography.fontFamily.bold }]}>
                    {r.name}
                  </Text>
                  <Text style={{ color: colors.text.secondary, fontSize: 13, marginTop: 4 }}>High Quality Audio</Text>
                </View>
              </View>
              {isSelected ? (
                <CheckCircle2 color={colors.secondary} size={28} />
              ) : (
                <PlayCircle color={colors.text.secondary} size={28} opacity={0.5} />
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 40 },
  headerTitle: { fontSize: 32, marginBottom: 8, marginTop: 16 },
  list: { gap: 16 },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
  },
  optionLeftContent: { flexDirection: 'row', alignItems: 'center' },
  optionText: { fontSize: 18 },
  reciterImage: { width: 64, height: 64, borderRadius: 32, marginRight: 16 },
  reciterImageFallback: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginRight: 16,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  reciterInitials: { fontSize: 20, fontWeight: 'bold', letterSpacing: 1 },
});
