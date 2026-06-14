import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Alert, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { Flame, CheckCircle2, Target, Trophy, ArrowRight } from 'lucide-react-native';
import { useStudyStore } from '../src/store/studyStore';
import { useTheme } from '../src/theme';
import { LinearGradient } from 'expo-linear-gradient';

export default function StudyPlanScreen() {
  const router = useRouter();
  const { activePlan, streak, createCustomPlan, markDayComplete, resetProgress, lastCompletedDate } = useStudyStore();
  const { colors, typography, spacing, borderRadius, shadows } = useTheme();

  const [customTitle, setCustomTitle] = useState('');
  const [customDays, setCustomDays] = useState('30');
  const [customTarget, setCustomTarget] = useState('');

  const today = new Date().toISOString().split('T')[0];
  const isCompletedToday = lastCompletedDate === today;

  const handleCreateCustomPlan = () => {
    if (!customTitle.trim() || !customDays.trim() || !customTarget.trim()) {
      Alert.alert('Missing Info', 'Please fill out all fields to create your plan.');
      return;
    }
    const days = parseInt(customDays);
    if (isNaN(days) || days <= 0) {
      Alert.alert('Invalid Days', 'Please enter a valid number of days.');
      return;
    }

    Alert.alert(
      "Start Custom Plan",
      `Are you sure you want to start a ${days}-day plan for "${customTitle}"?`,
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Start Plan", 
          style: "default",
          onPress: () => createCustomPlan(customTitle, days, customTarget) 
        }
      ]
    );
  };

  const renderDashboard = () => {
    if (!activePlan) return null;

    const progressPercent = Math.round((activePlan.currentDay / activePlan.totalDays) * 100);

    return (
      <View style={styles.dashboardContainer}>
        {/* Massive Glowing Dashboard Header */}
        <LinearGradient
          colors={['#0F4C3A', '#1A6B53']}
          style={[styles.heroDashboard, { borderRadius: borderRadius.xxl }]}
        >
          <View style={styles.heroTop}>
            <View style={styles.heroBadge}>
              <Flame size={20} color="#FFD54F" fill="#FFD54F" />
              <Text style={styles.heroBadgeText}>{streak} Day Streak</Text>
            </View>
            <TouchableOpacity onPress={resetProgress} style={styles.resetIcon}>
              <Text style={styles.resetText}>Reset</Text>
            </TouchableOpacity>
          </View>
          
          <Text style={[styles.heroTitle, { fontFamily: typography.fontFamily.bold }]}>{activePlan.title}</Text>
          <Text style={styles.heroSubtitle}>{activePlan.targetDescription}</Text>
          
          <View style={styles.progressContainer}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressText}>Day {activePlan.currentDay} of {activePlan.totalDays}</Text>
              <Text style={styles.progressText}>{progressPercent}%</Text>
            </View>
            <View style={styles.progressBarBg}>
              <View style={[styles.progressBarFill, { width: `${progressPercent}%` }]} />
            </View>
          </View>
        </LinearGradient>

        <Text style={[styles.sectionTitle, { color: colors.text.primary, fontFamily: typography.fontFamily.bold }]}>Today's Mission</Text>

        <TouchableOpacity 
          style={[
            styles.actionCard, 
            isCompletedToday ? { backgroundColor: 'rgba(76, 175, 80, 0.15)', borderColor: '#4CAF50' } : { backgroundColor: colors.surface, borderColor: 'rgba(255,255,255,0.05)' }
          ]}
          onPress={markDayComplete}
          disabled={isCompletedToday}
          activeOpacity={0.8}
        >
          <View style={styles.actionIconBox}>
            {isCompletedToday ? <CheckCircle2 color="#4CAF50" size={32} /> : <Target color={colors.secondary} size={32} />}
          </View>
          <View style={styles.actionTextContainer}>
            <Text style={[styles.actionTitle, { color: isCompletedToday ? '#4CAF50' : colors.text.primary, fontFamily: typography.fontFamily.bold }]}>
              {isCompletedToday ? 'Mission Accomplished' : 'Complete Daily Target'}
            </Text>
            <Text style={[styles.actionDesc, { color: colors.text.secondary }]}>
              {isCompletedToday ? "You're doing great! Come back tomorrow." : "Tap here when you finish today's reading."}
            </Text>
          </View>
        </TouchableOpacity>

      </View>
    );
  };

  const renderPlanSelection = () => {
    return (
      <View style={[styles.selectionContainer, activePlan && styles.marginTop]}>
        <Text style={[styles.sectionTitle, { color: colors.text.primary, fontFamily: typography.fontFamily.bold }]}>
          {activePlan ? 'Start a New Plan' : 'Create Custom Plan'}
        </Text>
        <Text style={{ color: colors.text.secondary, marginBottom: 32, fontSize: 16 }}>
          {activePlan ? 'Starting a new plan will replace your current active plan.' : 'Design a personalized study journey that fits your schedule.'}
        </Text>
        
        <View style={styles.formGroup}>
          <Text style={[styles.label, { color: colors.text.primary }]}>Plan Title</Text>
          <TextInput 
            style={[styles.input, { backgroundColor: colors.surface, color: colors.text.primary }]}
            placeholder="e.g. Memorize Surah Yaseen"
            placeholderTextColor={colors.text.secondary}
            value={customTitle}
            onChangeText={setCustomTitle}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={[styles.label, { color: colors.text.primary }]}>Duration (Days)</Text>
          <TextInput 
            style={[styles.input, { backgroundColor: colors.surface, color: colors.text.primary }]}
            placeholder="30"
            keyboardType="number-pad"
            placeholderTextColor={colors.text.secondary}
            value={customDays}
            onChangeText={setCustomDays}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={[styles.label, { color: colors.text.primary }]}>Daily Target</Text>
          <TextInput 
            style={[styles.input, { backgroundColor: colors.surface, color: colors.text.primary }]}
            placeholder="e.g. Read 12 Ayahs daily"
            placeholderTextColor={colors.text.secondary}
            value={customTarget}
            onChangeText={setCustomTarget}
          />
        </View>

        <TouchableOpacity style={[styles.createBtn, { backgroundColor: colors.primary }]} onPress={handleCreateCustomPlan} activeOpacity={0.8}>
          <Text style={styles.createBtnText}>Start My Plan</Text>
          <ArrowRight color="white" size={20} />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
      <Text style={[styles.pageHeader, { color: colors.text.primary, fontFamily: typography.fontFamily.bold }]}>Tracker</Text>
      {activePlan ? renderDashboard() : renderPlanSelection()}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, paddingTop: 60, paddingBottom: 60 },
  pageHeader: { fontSize: 32, marginBottom: 24 },
  
  dashboardContainer: { },
  heroDashboard: {
    padding: 24,
    minHeight: 220,
    justifyContent: 'space-between',
    marginBottom: 32,
    shadowColor: '#00C853',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 10,
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  heroBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  heroBadgeText: {
    color: '#FFD54F',
    fontWeight: 'bold',
    fontSize: 14,
  },
  resetIcon: {
    padding: 8,
  },
  resetText: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 14,
  },
  heroTitle: {
    fontSize: 28,
    color: '#FFFFFF',
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 24,
  },
  progressContainer: {
    marginTop: 'auto',
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  progressBarBg: {
    height: 12,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 6,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#FFD54F',
    borderRadius: 6,
  },

  sectionTitle: {
    fontSize: 22,
    marginBottom: 16,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 24,
    borderRadius: 24,
    borderWidth: 1,
  },
  actionIconBox: {
    marginRight: 20,
  },
  actionTextContainer: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 18,
    marginBottom: 4,
  },
  actionDesc: {
    fontSize: 14,
    lineHeight: 20,
  },

  // Selection
  selectionContainer: { marginTop: 16 },
  marginTop: { marginTop: 48 },
  formGroup: { marginBottom: 24 },
  label: { fontSize: 16, fontWeight: 'bold', marginBottom: 12 },
  input: { padding: 20, borderRadius: 16, fontSize: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)' },
  createBtn: { padding: 20, borderRadius: 16, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 12, marginTop: 16 },
  createBtnText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
});
