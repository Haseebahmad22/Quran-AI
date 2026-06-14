import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { CheckCircle2 } from 'lucide-react-native';
import { useTheme } from '../../src/theme';
import { useSettingsStore, AVAILABLE_TRANSLATIONS } from '../../src/store/settingsStore';

export default function TranslationsScreen() {
  const { translation, setTranslation } = useSettingsStore();
  const { colors, typography, spacing, borderRadius, shadows } = useTheme();

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
      <Text style={[styles.headerTitle, { color: colors.primary, fontFamily: typography.fontFamily.bold }]}>Translations</Text>
      <Text style={{ color: colors.text.secondary, marginBottom: 24, fontSize: 16 }}>Select your preferred language for the Qur'an text.</Text>
      
      <View style={styles.list}>
        {AVAILABLE_TRANSLATIONS.map((t, index) => {
          const isSelected = translation === t.id;
          return (
            <TouchableOpacity 
              key={t.id} 
              activeOpacity={0.8}
              style={[
                styles.optionItem,
                { backgroundColor: colors.surface, ...shadows.sm, borderRadius: borderRadius.xl },
                isSelected ? { borderColor: colors.secondary, borderWidth: 2 } : { borderColor: 'rgba(255,255,255,0.05)', borderWidth: 1 }
              ]}
              onPress={() => setTranslation(t.id)}
            >
              <View style={styles.optionLeftContent}>
                <Text style={[styles.optionText, { color: colors.text.primary }, isSelected && { color: colors.secondary, fontFamily: typography.fontFamily.bold }]}>
                  {t.name}
                </Text>
              </View>
              {isSelected && <CheckCircle2 color={colors.secondary} size={28} />}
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
});
