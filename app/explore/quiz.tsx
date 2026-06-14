import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { CheckCircle2, XCircle, Trophy, RefreshCcw, Sparkles } from 'lucide-react-native';
import { useTheme } from '../../src/theme';
import { LinearGradient } from 'expo-linear-gradient';

const QUIZZES = [
  {
    question: "Which Prophet is known as the Friend of Allah (Khalilullah)?",
    options: ["Prophet Muhammad (SAW)", "Prophet Ibrahim (AS)", "Prophet Musa (AS)", "Prophet Isa (AS)"],
    correct: 1,
  },
  {
    question: "In which month was the Qur'an revealed?",
    options: ["Muharram", "Rajab", "Ramadan", "Shawwal"],
    correct: 2,
  },
  {
    question: "Which Surah is known as the Heart of the Qur'an?",
    options: ["Surah Al-Mulk", "Surah Yaseen", "Surah Ar-Rahman", "Surah Al-Kahf"],
    correct: 1,
  },
  {
    question: "How many Sujud (prostrations) of recitation are there in the Qur'an?",
    options: ["10", "12", "15", "18"],
    correct: 2,
  },
  {
    question: "Which Prophet spoke from the cradle as an infant?",
    options: ["Prophet Yahya (AS)", "Prophet Isa (AS)", "Prophet Musa (AS)", "Prophet Ismail (AS)"],
    correct: 1,
  },
];

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

export default function DailyQuizScreen() {
  const { colors, typography, borderRadius, shadows } = useTheme();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const quiz = QUIZZES[currentQuestion];
  const isFinished = currentQuestion >= QUIZZES.length;
  const progressPercent = (currentQuestion / QUIZZES.length) * 100;

  const handleSelect = (index: number) => {
    if (selected !== null) return;
    setSelected(index);
    if (index === quiz.correct) {
      setScore(s => s + 1);
    }
    setTimeout(() => {
      setSelected(null);
      setCurrentQuestion(prev => prev + 1);
    }, 1500);
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelected(null);
  }

  if (isFinished) {
    const percentage = Math.round((score / QUIZZES.length) * 100);
    return (
      <View style={styles.container}>
        <LinearGradient colors={['#1B3A4B', '#0A0C0E']} style={StyleSheet.absoluteFillObject} />
        <View style={styles.endScreenContent}>
          
          <View style={[styles.glowCircle, { backgroundColor: colors.secondary }]} />
          
          <LinearGradient
            colors={['#D4AF37', '#9A7B2C']}
            style={[styles.trophyContainer, { ...shadows.xl }]}
          >
            <Trophy color="#FFFFFF" size={64} strokeWidth={1.5} />
          </LinearGradient>
          
          <Text style={[styles.finishedTitle, { color: colors.text.primary, fontFamily: typography.fontFamily.bold }]}>Mashallah!</Text>
          <Text style={[styles.scoreText, { color: 'rgba(255,255,255,0.7)', fontFamily: typography.fontFamily.bold }]}>
            You scored <Text style={{ color: colors.secondary }}>{score}</Text> out of {QUIZZES.length}
          </Text>
          
          <LinearGradient
            colors={['rgba(212, 175, 55, 0.2)', 'rgba(212, 175, 55, 0.05)']}
            style={[styles.percentageBadge, { borderColor: 'rgba(212, 175, 55, 0.3)', borderWidth: 1 }]}
          >
            <Sparkles color={colors.secondary} size={20} />
            <Text style={[styles.percentageText, { color: colors.secondary, fontFamily: typography.fontFamily.bold }]}>{percentage}% Accuracy</Text>
          </LinearGradient>

          <Text style={[styles.finishedSub, { color: 'rgba(255,255,255,0.5)' }]}>Excellent effort. May Allah increase you in beneficial knowledge.</Text>
          
          <TouchableOpacity 
            activeOpacity={0.8}
            onPress={restartQuiz}
            style={[styles.restartBtnWrapper, { ...shadows.lg }]}
          >
            <LinearGradient
              colors={['#D4AF37', '#B4932D']}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
              style={styles.restartBtn}
            >
              <RefreshCcw color="#000" size={20} strokeWidth={2.5} />
              <Text style={[styles.restartText, { fontFamily: typography.fontFamily.bold, color: '#000' }]}>Play Again</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#141E30', '#0A0C0E']} style={StyleSheet.absoluteFillObject} />

      <View style={styles.header}>
        <View style={[styles.headerBadge, { backgroundColor: 'rgba(212, 175, 55, 0.1)', borderColor: 'rgba(212, 175, 55, 0.2)', borderWidth: 1 }]}>
          <Text style={[styles.headerSubtitle, { color: colors.secondary, fontFamily: typography.fontFamily.bold }]}>
            Q {currentQuestion + 1}/{QUIZZES.length}
          </Text>
        </View>
        <View style={[styles.scoreBadge, { backgroundColor: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1 }]}>
          <Trophy color={colors.secondary} size={16} strokeWidth={2.5} />
          <Text style={[styles.scoreBadgeText, { color: colors.text.primary, fontFamily: typography.fontFamily.bold }]}>{score}</Text>
        </View>
      </View>

      <View style={styles.progressTrack}>
        <LinearGradient 
          colors={['#D4AF37', '#F3E5AB']} 
          start={{x:0,y:0}} end={{x:1,y:0}} 
          style={[styles.progressFill, { width: `${progressPercent}%` }]} 
        />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        
        <LinearGradient 
          colors={['rgba(30, 45, 60, 0.9)', 'rgba(15, 20, 25, 0.95)']}
          style={[styles.questionCard, { borderRadius: borderRadius.xl, borderColor: 'rgba(255,255,255,0.08)', borderWidth: 1, ...shadows.md }]}
        >
          <View style={styles.quoteIconBox}>
            <Text style={{ fontSize: 60, color: colors.secondary, opacity: 0.15, fontWeight: 'bold' }}>"</Text>
          </View>
          <Text style={[styles.questionText, { color: colors.text.primary, fontFamily: typography.fontFamily.bold }]}>
            {quiz.question}
          </Text>
        </LinearGradient>
        
        <View style={styles.optionsList}>
          {quiz.options.map((opt, i) => {
            const isSelected = selected === i;
            const isCorrect = i === quiz.correct;
            const showResult = selected !== null;
            
            let bgColors = ['rgba(255,255,255,0.03)', 'rgba(255,255,255,0.01)'];
            let borderColor = 'rgba(255,255,255,0.08)';
            let labelBg = 'rgba(255,255,255,0.08)';
            let labelColor = colors.text.secondary;
            let textColor = colors.text.primary;
            let icon = null;
            
            if (showResult) {
              if (isCorrect) {
                bgColors = ['#0F4C3A', '#082D22'];
                borderColor = '#10B981';
                labelBg = '#10B981';
                labelColor = '#FFF';
                textColor = '#FFF';
                icon = <CheckCircle2 color="#10B981" size={28} strokeWidth={2.5} />;
              } else if (isSelected) {
                bgColors = ['#4A1C1C', '#2A0D0D'];
                borderColor = '#EF4444';
                labelBg = '#EF4444';
                labelColor = '#FFF';
                textColor = '#FFF';
                icon = <XCircle color="#EF4444" size={28} strokeWidth={2.5} />;
              }
            } else if (isSelected) {
                borderColor = colors.secondary;
            }

            return (
              <TouchableOpacity 
                key={i} 
                onPress={() => handleSelect(i)}
                activeOpacity={0.8}
                disabled={showResult}
                style={styles.optionWrapper}
              >
                <LinearGradient
                  colors={bgColors as any}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={[
                    styles.optionCard, 
                    { borderRadius: borderRadius.xl, borderColor, borderWidth: 2 }
                  ]}
                >
                  <View style={[styles.optionLabelBox, { backgroundColor: labelBg }]}>
                    <Text style={[styles.optionLabelText, { color: labelColor, fontFamily: typography.fontFamily.bold }]}>{OPTION_LABELS[i]}</Text>
                  </View>
                  
                  <Text style={[
                    styles.optionText, 
                    { color: textColor, fontFamily: (isSelected || (showResult && isCorrect)) ? typography.fontFamily.bold : typography.fontFamily.regular }
                  ]}>
                    {opt}
                  </Text>
                  
                  {icon && <View style={styles.iconWrapper}>{icon}</View>}
                </LinearGradient>
              </TouchableOpacity>
            )
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0C0E' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
  },
  headerBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  headerSubtitle: {
    fontSize: 14,
    letterSpacing: 1,
  },
  scoreBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  scoreBadgeText: {
    fontSize: 16,
  },
  progressTrack: {
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.05)',
    marginHorizontal: 24,
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 24,
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  content: { padding: 24, paddingBottom: 80 },
  questionCard: {
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 220,
    marginBottom: 40,
    position: 'relative',
    overflow: 'hidden',
  },
  quoteIconBox: {
    position: 'absolute',
    top: -10,
    left: 20,
  },
  questionText: { 
    fontSize: 28, 
    lineHeight: 42,
    textAlign: 'center',
    zIndex: 1,
  },
  optionsList: { gap: 16 },
  optionWrapper: {
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
  },
  optionLabelBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  optionLabelText: {
    fontSize: 16,
  },
  optionText: { 
    fontSize: 18,
    flex: 1,
    marginRight: 16,
    lineHeight: 26,
  },
  iconWrapper: {
    marginLeft: 'auto',
  },
  endScreenContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    position: 'relative',
  },
  glowCircle: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    opacity: 0.15,
    top: '20%',
  },
  trophyContainer: {
    width: 140,
    height: 140,
    borderRadius: 70,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  finishedTitle: {
    fontSize: 42,
    marginBottom: 16,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  scoreText: {
    fontSize: 22,
    marginBottom: 24,
  },
  percentageBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 30,
    marginBottom: 32,
  },
  percentageText: {
    fontSize: 18,
  },
  finishedSub: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 48,
    paddingHorizontal: 10,
  },
  restartBtnWrapper: {
    borderRadius: 30,
    overflow: 'hidden',
  },
  restartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 40,
    paddingVertical: 20,
  },
  restartText: {
    fontSize: 20,
  },
});
