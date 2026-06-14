import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Switch } from 'react-native';
import { useRouter } from 'expo-router';
import { Bookmark, Mic2, Languages, ChevronRight, Star, Share2, Shield, FileText, ExternalLink, Settings, User, Moon } from 'lucide-react-native';
import { theme } from '../../src/theme';
import { useSettingsStore } from '../../src/store/settingsStore';

export default function MenuScreen() {
  const router = useRouter();
  const { isDarkMode, toggleDarkMode } = useSettingsStore();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Menu</Text>
      </View>

      <Text style={styles.sectionTitle}>Account</Text>
      <View style={styles.section}>
        <TouchableOpacity style={[styles.menuItem, styles.noBorder]} onPress={() => router.push('/profile')}>
          <View style={styles.menuItemLeft}>
            <User color={theme.colors.text.secondary} strokeWidth={1.5} size={22} style={styles.actionIcon} />
            <Text style={styles.menuItemText}>My Profile</Text>
          </View>
          <ChevronRight color={theme.colors.text.secondary} strokeWidth={1.5} size={20} />
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Content</Text>
      <View style={styles.section}>
        <TouchableOpacity style={styles.menuItem} onPress={() => router.push('/menu/reciters')}>
          <View style={styles.menuItemLeft}>
            <Mic2 color={theme.colors.text.secondary} strokeWidth={1.5} size={22} style={styles.actionIcon} />
            <Text style={styles.menuItemText}>Audio Reciters</Text>
          </View>
          <ChevronRight color={theme.colors.text.secondary} strokeWidth={1.5} size={20} />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.menuItem, styles.noBorder]} onPress={() => router.push('/menu/translations')}>
          <View style={styles.menuItemLeft}>
            <Languages color={theme.colors.text.secondary} strokeWidth={1.5} size={22} style={styles.actionIcon} />
            <Text style={styles.menuItemText}>Translations</Text>
          </View>
          <ChevronRight color={theme.colors.text.secondary} strokeWidth={1.5} size={20} />
        </TouchableOpacity>
      </View>



      <Text style={styles.sectionTitle}>Support</Text>
      <View style={styles.section}>
        <TouchableOpacity style={styles.menuItem}>
          <View style={styles.menuItemLeft}>
            <Star color={theme.colors.text.secondary} strokeWidth={1.5} size={22} style={styles.actionIcon} />
            <Text style={styles.menuItemText}>Rate the App</Text>
          </View>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.menuItem}>
          <View style={styles.menuItemLeft}>
            <Share2 color={theme.colors.text.secondary} strokeWidth={1.5} size={22} style={styles.actionIcon} />
            <Text style={styles.menuItemText}>Share App</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <View style={styles.menuItemLeft}>
            <Shield color={theme.colors.text.secondary} strokeWidth={1.5} size={22} style={styles.actionIcon} />
            <Text style={styles.menuItemText}>Privacy Policy</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.menuItem, styles.noBorder]}>
          <View style={styles.menuItemLeft}>
            <FileText color={theme.colors.text.secondary} strokeWidth={1.5} size={22} style={styles.actionIcon} />
            <Text style={styles.menuItemText}>Terms and Conditions</Text>
          </View>
        </TouchableOpacity>
      </View>
      
      <Text style={styles.versionText}>Qur'an Chat AI Version 1.0.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.md,
  },
  header: {
    marginBottom: theme.spacing.lg,
    paddingTop: theme.spacing.md,
  },
  headerTitle: {
    fontSize: theme.typography.fontSize.xxl,
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.colors.primary,
  },
  sectionTitle: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    textTransform: 'uppercase',
    fontWeight: 'bold',
    marginBottom: theme.spacing.sm,
    marginLeft: theme.spacing.xs,
    marginTop: theme.spacing.lg,
  },
  section: {
    backgroundColor: 'transparent',
    marginBottom: theme.spacing.lg,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  noBorder: {
    borderBottomWidth: 0,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionIcon: {
    marginRight: theme.spacing.md,
  },
  menuItemText: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text.primary,
  },
  versionText: {
    textAlign: 'center',
    color: theme.colors.text.secondary,
    fontSize: theme.typography.fontSize.sm,
    marginTop: theme.spacing.xxl,
    marginBottom: theme.spacing.xxl,
  },
});
