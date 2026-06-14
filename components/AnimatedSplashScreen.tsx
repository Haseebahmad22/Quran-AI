import React, { useEffect } from 'react';
import { StyleSheet, Dimensions, View, Text } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  withDelay,
  withSpring,
  Easing,
  withRepeat,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../src/theme';
import { BookOpen, Sparkles } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

interface Props {
  onFinish: () => void;
}

export default function AnimatedSplashScreen({ onFinish }: Props) {
  const logoScale = useSharedValue(0.5);
  const logoOpacity = useSharedValue(0);
  const textOpacity = useSharedValue(0);
  const textTranslateY = useSharedValue(30);
  
  const glowScale = useSharedValue(0.8);
  const glowOpacity = useSharedValue(0);

  useEffect(() => {
    // Sequence of animations
    logoOpacity.value = withTiming(1, { duration: 1000, easing: Easing.out(Easing.exp) });
    logoScale.value = withSpring(1, { damping: 12, stiffness: 90 });

    textOpacity.value = withDelay(
      600,
      withTiming(1, { duration: 1000, easing: Easing.out(Easing.exp) })
    );
    textTranslateY.value = withDelay(
      600,
      withTiming(0, { duration: 1000, easing: Easing.out(Easing.exp) })
    );

    glowOpacity.value = withDelay(
      400,
      withTiming(0.4, { duration: 1000 })
    );
    
    // Continuous pulsing glow
    glowScale.value = withDelay(
      400,
      withRepeat(
        withSequence(
          withTiming(1.3, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
          withTiming(0.9, { duration: 1500, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        true
      )
    );

    // Call onFinish after animations complete
    const timeout = setTimeout(() => {
      onFinish();
    }, 4500);

    return () => clearTimeout(timeout);
  }, []);

  const logoAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: logoOpacity.value,
      transform: [{ scale: logoScale.value }],
    };
  });

  const textAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: textOpacity.value,
      transform: [{ translateY: textTranslateY.value }],
    };
  });
  
  const glowAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: glowOpacity.value,
      transform: [{ scale: glowScale.value }],
    };
  });

  return (
    <LinearGradient
      colors={['#187A76', '#083325']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      {/* Background glowing aura */}
      <Animated.View style={[styles.glowCircle, glowAnimatedStyle]} />

      <Animated.View style={[styles.logoContainer, logoAnimatedStyle]}>
        <LinearGradient
          colors={['#D4AF37', '#9A7B2C']}
          style={styles.iconGradientBg}
        >
          <BookOpen size={72} color="#FFFFFF" strokeWidth={1.5} />
        </LinearGradient>
      </Animated.View>

      <Animated.View style={[styles.textContainer, textAnimatedStyle]}>
        <Text style={styles.title}>Al-Quran</Text>
        <View style={styles.subtitleRow}>
          <Sparkles color="rgba(212, 175, 55, 0.8)" size={16} />
          <Text style={styles.subtitle}>The Final Revelation</Text>
          <Sparkles color="rgba(212, 175, 55, 0.8)" size={16} />
        </View>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: width,
    height: height,
  },
  glowCircle: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: '#D4AF37',
    top: height / 2 - 200,
    filter: 'blur(50px)', // web only, fallback to opacity
  },
  logoContainer: {
    marginBottom: 40,
    shadowColor: '#D4AF37',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 15,
  },
  iconGradientBg: {
    width: 130,
    height: 130,
    borderRadius: 65,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  textContainer: {
    alignItems: 'center',
  },
  title: {
    fontFamily: theme.typography.fontFamily.bold,
    fontSize: 48,
    color: '#FFFFFF',
    marginBottom: 12,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 8,
  },
  subtitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  subtitle: {
    fontFamily: theme.typography.fontFamily.regular,
    fontSize: 18,
    color: '#D4AF37',
    letterSpacing: 3,
    textTransform: 'uppercase',
  },
});
