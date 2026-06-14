import React, { useState, useRef } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Send, Bot, User, Sparkles } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown } from 'react-native-reanimated';
import Markdown from 'react-native-markdown-display';
import { theme } from '../../src/theme';
import { VerseCard } from '../../src/components/ui/VerseCard';

interface CitedRef {
  surahNumber: number;
  ayahNumber: number;
  textAr: string;
  translation: string;
  surahName: string;
}

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  citedRefs?: CitedRef[];
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: '1',
    text: 'As-salamu alaykum! How can I help you explore the Qur\'an today?',
    sender: 'ai',
    timestamp: new Date(),
  }
];

const QUICK_PROMPTS = [
  "What does the Qur'an say about patience?",
  "Tell me the story of Prophet Musa (AS)",
  "Show me verses about gratitude",
  "How to deal with anxiety in Islam?",
];

const MOCK_AI_RESPONSES: Record<string, Omit<Message, 'id' | 'sender' | 'timestamp'>> = {
  "What does the Qur'an say about patience?": {
    text: "The Qur'an speaks extensively about patience (**Sabr**), framing it as a beautiful virtue that brings immense reward. Allah promises to be with those who are patient and rewards them without measure.\n\nHere are some key benefits of patience mentioned in Islam:\n- **Infinite Reward:** Those who are patient are rewarded without account.\n- **Divine Support:** Allah is with the patient.\n- **Forgiveness of Sins:** Hardships borne with patience expiate sins.",
    citedRefs: [
      {
        surahNumber: 2,
        ayahNumber: 153,
        surahName: "Al-Baqarah",
        textAr: "يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
        translation: "O you who have believed, seek help through patience and prayer. Indeed, Allah is with the patient."
      },
      {
        surahNumber: 39,
        ayahNumber: 10,
        surahName: "Az-Zumar",
        textAr: "إِنَّمَا يُوَفَّى الصَّابِرُونَ أَجْرَهُمْ بِغَيْرِ حِسَابٍ",
        translation: "Indeed, the patient will be given their reward without account."
      }
    ]
  },
  "Tell me the story of Prophet Musa (AS)": {
    text: "Prophet Musa (AS) is the most frequently mentioned prophet in the Qur'an. His story is one of profound faith, standing up against the tyranny of Pharaoh, and leading the Israelites to freedom.\n\nKey themes from his life:\n- **Trust in Allah:** His mother placing him in the river.\n- **Standing for Justice:** Confronting the tyrannical Pharaoh.\n- **Miracles:** The splitting of the Red Sea.",
    citedRefs: [
      {
        surahNumber: 20,
        ayahNumber: 24,
        surahName: "Ta-Ha",
        textAr: "اذْهَبْ إِلَىٰ فِرْعَوْنَ إِنَّهُ طَغَىٰ",
        translation: "Go to Pharaoh. Indeed, he has transgressed."
      },
      {
        surahNumber: 26,
        ayahNumber: 63,
        surahName: "Ash-Shu'ara",
        textAr: "فَأَوْحَيْنَا إِلَىٰ مُوسَىٰ أَنِ اضْرِبْ بِعَصَاكَ الْبَحْرَ ۖ فَانْفَلَقَ فَكَانَ كُلُّ فِرْقٍ كَالطَّوْدِ الْعَظِيمِ",
        translation: "Then We inspired to Moses, 'Strike with your staff the sea,' and it parted, and each portion was like a great towering mountain."
      }
    ]
  },
  "Show me verses about gratitude": {
    text: "Gratitude (Shukr) is highly emphasized in Islam. Allah promises that if you are grateful for His blessings, He will surely increase you in them. It is both a state of the heart and a conscious action.",
    citedRefs: [
      {
        surahNumber: 14,
        ayahNumber: 7,
        surahName: "Ibrahim",
        textAr: "وَإِذْ تَأَذَّنَ رَبُّكُمْ لَئِنْ شَكَرْتُمْ لَأَزِيدَنَّكُمْ ۖ وَلَئِنْ كَفَرْتُمْ إِنَّ عَذَابِي لَشَدِيدٌ",
        translation: "And [remember] when your Lord proclaimed, 'If you are grateful, I will surely increase you [in favor]; but if you deny, indeed, My punishment is severe.'"
      }
    ]
  },
  "How to deal with anxiety in Islam?": {
    text: "Islam provides a deeply spiritual approach to dealing with anxiety. The Qur'an advises believers to find peace in the remembrance of Allah, to rely on Him completely (Tawakkul), and to recognize that after hardship comes ease.",
    citedRefs: [
      {
        surahNumber: 13,
        ayahNumber: 28,
        surahName: "Ar-Ra'd",
        textAr: "الَّذِينَ آمَنُوا وَتَطْمَئِنُّ قُلُوبُهُمْ بِذِكْرِ اللَّهِ ۗ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
        translation: "Those who have believed and whose hearts are assured by the remembrance of Allah. Unquestionably, by the remembrance of Allah hearts are assured."
      },
      {
        surahNumber: 94,
        ayahNumber: 5,
        surahName: "Ash-Sharh",
        textAr: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا",
        translation: "For indeed, with hardship [will be] ease."
      }
    ]
  }
};

export default function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  const sendMessage = (text: string = inputText) => {
    if (!text.trim()) return;

    const newUserMsg: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, newUserMsg]);
    setInputText('');
    setIsTyping(true);
    
    // Scroll to bottom
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);

    const delay = 2500 + Math.random() * 1000; // 2.5 to 3.5 seconds delay

    setTimeout(() => {
      const mockResponse = MOCK_AI_RESPONSES[text.trim()];
      
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: mockResponse ? mockResponse.text : "Thank you for your question. As this is a demo, I only have rich responses prepared for the suggested quick prompts above. Please try one of those!",
        citedRefs: mockResponse?.citedRefs,
        sender: 'ai',
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
      
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 200);
      
    }, delay);
  };

  const renderMessage = ({ item, index }: { item: Message; index: number }) => {
    const isAi = item.sender === 'ai';

    return (
      <Animated.View 
        entering={FadeInDown.delay(index * 100).springify()} 
        style={[styles.messageWrapper, isAi ? styles.messageWrapperAi : styles.messageWrapperUser]}
      >
        
        {isAi ? (
          <View style={styles.aiContentContainer}>
            <LinearGradient
              colors={['#0F4C3A', '#187A76']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.messageBubble, styles.messageBubbleAi]}
            >
              <Markdown style={{ 
                body: { color: theme.colors.surface, fontSize: theme.typography.fontSize.md, lineHeight: 22 },
                strong: { fontFamily: theme.typography.fontFamily.bold },
                bullet_list: { marginTop: 8, marginBottom: 8 }
              }}>
                {item.text}
              </Markdown>
              
              {item.citedRefs && item.citedRefs.length > 0 && (
                <View style={styles.citedRefsContainer}>
                  {item.citedRefs.map((ref, idx) => (
                    <View key={idx} style={styles.citedRefCardWrapper}>
                       <VerseCard 
                         surahName={ref.surahName}
                         surahNumber={ref.surahNumber}
                         ayahNumber={ref.ayahNumber}
                         textAr={ref.textAr}
                         translation={ref.translation}
                         isListMode={true}
                       />
                    </View>
                  ))}
                </View>
              )}
            </LinearGradient>
          </View>
        ) : (
          <View style={[styles.messageBubble, styles.messageBubbleUser]}>
            <Text style={styles.messageTextUser}>{item.text}</Text>
          </View>
        )}
      </Animated.View>
    );
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <View style={styles.chatHeader}>
        <Text style={styles.headerTitle}>Ask Qur'an AI</Text>
        <Text style={styles.headerSubtitle}>Powered by Alquran.cloud</Text>
      </View>
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={item => item.id}
        renderItem={renderMessage}
        contentContainerStyle={styles.listContainer}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
      />
      
      {isTyping && (
        <Animated.View entering={FadeInDown} style={styles.typingIndicator}>
          <Text style={styles.typingText}>Qur'an AI is reflecting...</Text>
        </Animated.View>
      )}

      {/* Quick Prompts - Only show if user hasn't sent a message yet */}
      {messages.length === 1 && (
        <View style={styles.promptsWrapper}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.promptsContainer}>
            {QUICK_PROMPTS.map((prompt, index) => (
              <TouchableOpacity 
                key={index} 
                style={styles.promptPill}
                onPress={() => sendMessage(prompt)}
              >
                <Sparkles size={14} color={theme.colors.secondary} strokeWidth={2.5} />
                <Text style={styles.promptText}>{prompt}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Ask a question..."
          placeholderTextColor={theme.colors.text.secondary}
          multiline
        />
        <TouchableOpacity 
          style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]} 
          onPress={() => sendMessage()}
          disabled={!inputText.trim()}
        >
          <Send color={inputText.trim() ? theme.colors.surface : theme.colors.text.secondary} size={20} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  listContainer: {
    padding: theme.spacing.md,
    paddingBottom: theme.spacing.xl,
  },
  messageWrapper: {
    flexDirection: 'row',
    marginBottom: theme.spacing.md,
    alignItems: 'flex-end',
  },
  messageWrapperAi: {
    justifyContent: 'flex-start',
    paddingRight: '15%', 
  },
  messageWrapperUser: {
    justifyContent: 'flex-end',
    paddingLeft: '15%',
  },
  aiContentContainer: {
    flex: 1,
  },
  messageBubble: {
    padding: theme.spacing.md,
    borderRadius: 20,
    ...theme.shadows.sm,
  },
  messageBubbleAi: {
    borderBottomLeftRadius: 4,
    alignSelf: 'flex-start', // Keep bubble compact if text is short
  },
  messageBubbleUser: {
    backgroundColor: theme.colors.surface,
    borderBottomRightRadius: 4,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)', // subtle gold border
  },
  messageTextAi: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.surface,
    lineHeight: 22,
  },
  messageTextUser: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text.primary,
    lineHeight: 22,
  },
  citedRefsContainer: {
    marginTop: theme.spacing.xs,
  },
  citedRefCardWrapper: {
    marginBottom: -theme.spacing.sm, // tighten up spacing between multiple cards
  },
  typingIndicator: {
    padding: theme.spacing.md,
    paddingLeft: theme.spacing.xl,
  },
  typingText: {
    color: theme.colors.text.secondary,
    fontStyle: 'italic',
  },
  chatHeader: {
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
  },
  headerTitle: {
    fontSize: theme.typography.fontSize.xxl,
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.colors.text.primary,
  },
  headerSubtitle: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    marginTop: 2,
  },
  promptsWrapper: {
    marginBottom: theme.spacing.sm,
  },
  promptsContainer: {
    paddingHorizontal: theme.spacing.md,
  },
  promptPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(212, 175, 55, 0.08)',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: 10,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)',
    marginRight: theme.spacing.sm,
  },
  promptText: {
    color: theme.colors.text.primary,
    fontSize: theme.typography.fontSize.sm,
    marginLeft: theme.spacing.md,
    fontWeight: '500',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: theme.spacing.md,
    backgroundColor: theme.colors.background,
    alignItems: 'flex-end',
    marginBottom: theme.spacing.sm,
  },
  input: {
    flex: 1,
    minHeight: 48,
    maxHeight: 120,
    backgroundColor: theme.colors.surface,
    borderRadius: 24,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: 14,
    paddingBottom: 14,
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text.primary,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  sendButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: theme.spacing.sm,
  },
  sendButtonDisabled: {
    backgroundColor: theme.colors.surfaceAlt,
  },
});
