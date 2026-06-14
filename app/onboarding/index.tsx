import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { router } from 'expo-router';
import Animated, { FadeInRight, FadeOutLeft, SlideInRight, SlideOutLeft } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../../src/theme';
import { useAppStore } from '../../src/store/useAppStore';
import { BookOpen, Headphones, Brain, ArrowRight, CheckCircle2 } from 'lucide-react-native';

const { width } = Dimensions.get('window');

type Step = 'welcome' | 'goal' | 'proficiency' | 'ready';

export default function OnboardingScreen() {
  const [step, setStep] = useState<Step>('welcome');
  const completeOnboarding = useAppStore((state) => state.completeOnboarding);
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);
  const [selectedProficiency, setSelectedProficiency] = useState<string | null>(null);

  const handleComplete = () => {
    completeOnboarding();
    router.replace('/(tabs)');
  };

  const renderWelcome = () => (
    <Animated.View 
      entering={FadeInRight.duration(600).springify()} 
      exiting={FadeOutLeft}
      style={styles.stepContainer}
    >
      <View style={styles.iconCircle}>
        <BookOpen size={48} color={theme.colors.secondary} />
      </View>
      <Text style={styles.title}>Welcome to Al-Qur'an</Text>
      <Text style={styles.description}>
        Your beautiful, personal companion for reading, listening, and reflecting on the Divine Revelation.
      </Text>
      <TouchableOpacity style={styles.primaryButtonWrapper} onPress={() => setStep('goal')}>
        <LinearGradient
          colors={['#187A76', '#083325']}
          style={styles.primaryButton}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.primaryButtonText}>Begin Journey</Text>
          <ArrowRight size={20} color={theme.colors.secondary} style={styles.buttonIcon} />
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );

  const renderGoal = () => (
    <Animated.View 
      entering={SlideInRight} 
      exiting={SlideOutLeft}
      style={styles.stepContainer}
    >
      <Text style={styles.title}>What is your main goal?</Text>
      <Text style={styles.description}>Select one to help us tailor your experience.</Text>
      
      <View style={styles.optionsContainer}>
        {[
          { id: 'read', label: 'Reading & Reciting', icon: BookOpen },
          { id: 'listen', label: 'Listening', icon: Headphones },
          { id: 'memorize', label: 'Memorization', icon: Brain },
        ].map((item) => (
          <TouchableOpacity 
            key={item.id} 
            style={[styles.optionCard, selectedGoal === item.id && styles.optionCardSelected]}
            onPress={() => setSelectedGoal(item.id)}
          >
            <View style={[styles.optionIconWrapper, selectedGoal === item.id && styles.optionIconWrapperSelected]}>
              <item.icon size={22} color={selectedGoal === item.id ? theme.colors.background : theme.colors.secondary} />
            </View>
            <Text style={[styles.optionText, selectedGoal === item.id && styles.optionTextSelected]}>
              {item.label}
            </Text>
            {selectedGoal === item.id && <CheckCircle2 size={20} color={theme.colors.secondary} style={styles.checkIcon} />}
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity 
        style={[styles.primaryButtonWrapper, !selectedGoal && styles.primaryButtonDisabled]} 
        onPress={() => setStep('proficiency')}
        disabled={!selectedGoal}
      >
        <LinearGradient colors={['#187A76', '#083325']} style={styles.primaryButton} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
          <Text style={styles.primaryButtonText}>Continue</Text>
          <ArrowRight size={20} color={theme.colors.secondary} style={styles.buttonIcon} />
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );

  const renderProficiency = () => (
    <Animated.View 
      entering={SlideInRight} 
      exiting={SlideOutLeft}
      style={styles.stepContainer}
    >
      <Text style={styles.title}>Arabic Reading Level</Text>
      <Text style={styles.description}>How comfortable are you reading Arabic text?</Text>
      
      <View style={styles.optionsContainer}>
        {[
          { id: 'beginner', label: 'Beginner', desc: 'I need transliteration' },
          { id: 'intermediate', label: 'Intermediate', desc: 'I can read slowly' },
          { id: 'advanced', label: 'Advanced', desc: 'I read fluently' },
        ].map((item) => (
          <TouchableOpacity 
            key={item.id} 
            style={[styles.optionCard, selectedProficiency === item.id && styles.optionCardSelected]}
            onPress={() => setSelectedProficiency(item.id)}
          >
            <View style={styles.optionContent}>
              <Text style={[styles.optionText, selectedProficiency === item.id && styles.optionTextSelected]}>
                {item.label}
              </Text>
              <Text style={styles.optionDesc}>{item.desc}</Text>
            </View>
            {selectedProficiency === item.id && <CheckCircle2 size={20} color={theme.colors.primary} style={styles.checkIcon} />}
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.secondaryButton} onPress={() => setStep('goal')}>
          <Text style={styles.secondaryButtonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.primaryButtonWrapper, styles.flexButton, !selectedProficiency && styles.primaryButtonDisabled]} 
          onPress={() => setStep('ready')}
          disabled={!selectedProficiency}
        >
          <LinearGradient colors={['#187A76', '#083325']} style={styles.primaryButton} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
            <Text style={styles.primaryButtonText}>Continue</Text>
            <ArrowRight size={20} color={theme.colors.secondary} style={styles.buttonIcon} />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );

  const renderReady = () => (
    <Animated.View 
      entering={SlideInRight} 
      exiting={SlideOutLeft}
      style={styles.stepContainer}
    >
      <View style={styles.iconCircle}>
        <CheckCircle2 size={48} color={theme.colors.secondary} />
      </View>
      <Text style={styles.title}>You're All Set!</Text>
      <Text style={styles.description}>
        May Allah bless your journey with the Qur'an. Let's begin.
      </Text>
      <TouchableOpacity style={styles.primaryButtonWrapper} onPress={handleComplete}>
        <LinearGradient colors={['#187A76', '#083325']} style={styles.primaryButton} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
          <Text style={styles.primaryButtonText}>Start Exploring</Text>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <LinearGradient
      colors={[theme.colors.surface, theme.colors.background]}
      style={styles.container}
    >
      {step === 'welcome' && renderWelcome()}
      {step === 'goal' && renderGoal()}
      {step === 'proficiency' && renderProficiency()}
      {step === 'ready' && renderReady()}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  stepContainer: {
    width: '100%',
    alignItems: 'center',
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(212, 175, 55, 0.1)', // Gold tint
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)',
  },
  title: {
    fontFamily: theme.typography.fontFamily.bold,
    fontSize: theme.typography.fontSize.xxl,
    color: theme.colors.secondary, // Gold
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    fontFamily: theme.typography.fontFamily.regular,
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
    paddingHorizontal: 16,
  },
  optionsContainer: {
    width: '100%',
    marginBottom: 40,
    gap: 16,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.sm,
  },
  optionCardSelected: {
    borderColor: theme.colors.secondary,
    backgroundColor: theme.colors.surfaceAlt,
  },
  optionIconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionIconWrapperSelected: {
    backgroundColor: theme.colors.secondary,
  },
  optionContent: {
    flex: 1,
  },
  optionText: {
    fontFamily: theme.typography.fontFamily.medium,
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text.primary,
    marginLeft: 16,
  },
  optionTextSelected: {
    color: theme.colors.secondary,
    fontFamily: theme.typography.fontFamily.bold,
  },
  optionDesc: {
    fontFamily: theme.typography.fontFamily.regular,
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    marginTop: 4,
    marginLeft: 16,
  },
  checkIcon: {
    marginLeft: 'auto',
  },
  buttonRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 12,
  },
  primaryButtonWrapper: {
    width: '100%',
    borderRadius: 30,
    overflow: 'hidden',
    ...theme.shadows.md,
  },
  primaryButton: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonDisabled: {
    opacity: 0.5,
  },
  flexButton: {
    flex: 1,
  },
  secondaryButton: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    fontFamily: theme.typography.fontFamily.bold,
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text.primary,
    letterSpacing: 1,
  },
  secondaryButtonText: {
    fontFamily: theme.typography.fontFamily.medium,
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text.primary,
  },
  buttonIcon: {
    marginLeft: 8,
  },
});
