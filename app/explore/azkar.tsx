import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { useTheme } from '../../src/theme';
import { Moon, Sun, Clock, BedDouble, ArrowLeft, RefreshCw, ChevronRight } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

const AZKAR_DATA = {
  morning: [
    {
      id: 1,
      arabic: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
      transliteration: "Asbahna wa-asbahal-mulku lillah walhamdu lillah, la ilaha ill-allah, wahdahu la shareeka lah, lahul-mulku wa lahul-hamd, wa huwa 'ala kulli shai'in qadeer.",
      translation: "We have reached the morning and at this very time unto Allah belongs all sovereignty, and all praise is for Allah. None has the right to be worshipped except Allah, alone, without partner, to Him belongs all sovereignty and praise and He is over all things omnipotent.",
      count: 1
    },
    {
      id: 2,
      arabic: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ",
      transliteration: "Allahumma bika asbahna wa bika amsayna, wa bika nahya wa bika namootu wa ilaykan-nushoor.",
      translation: "O Allah, by Your leave we have reached the morning and by Your leave we have reached the evening, by Your leave we live and die and unto You is our resurrection.",
      count: 1
    },
    {
      id: 3,
      arabic: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
      transliteration: "Allahumma anta Rabbi la ilaha illa anta, khalaqtani wa ana 'abduka, wa ana 'ala 'ahdika wa wa'dika mastata'tu, a'oodhu bika min sharri ma sana'tu, aboo'u laka bini'matika 'alayya, wa aboo'u bidhanbi faghfir li fa innahu la yaghfirudh-dhunooba illa anta.",
      translation: "O Allah, You are my Lord, none has the right to be worshipped except You, You created me and I am Your servant and I abide to Your covenant and promise as best I can, I take refuge in You from the evil of which I have committed. I acknowledge Your favour upon me and I acknowledge my sin, so forgive me, for verily none can forgive sin except You.",
      count: 1
    }
  ],
  evening: [
    {
      id: 4,
      arabic: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ",
      transliteration: "Amsayna wa-amsal-mulku lillah walhamdu lillah, la ilaha ill-allah, wahdahu la shareeka lah.",
      translation: "We have reached the evening and at this very time unto Allah belongs all sovereignty, and all praise is for Allah. None has the right to be worshipped except Allah, alone, without partner.",
      count: 1
    },
    {
      id: 5,
      arabic: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ",
      transliteration: "Allahumma bika amsayna wa bika asbahna, wa bika nahya wa bika namootu wa ilaykal-maseer.",
      translation: "O Allah, by Your leave we have reached the evening and by Your leave we have reached the morning, by Your leave we live and die and unto You is our return.",
      count: 1
    }
  ],
  afterPrayer: [
    {
      id: 6,
      arabic: "أَسْتَغْفِرُ اللَّهَ (ثَلاثاً) اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",
      transliteration: "Astaghfirullah (3 times). Allahumma antas-salam wa minkas-salam, tabarakta ya dhal-jalali wal-ikram.",
      translation: "I seek the forgiveness of Allah (three times). O Allah, You are Peace and from You comes peace. Blessed are You, O Owner of majesty and honor.",
      count: 3
    },
    {
      id: 7,
      arabic: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ",
      transliteration: "La ilaha ill-allah wahdahu la shareeka lah, lahul-mulku wa lahul-hamd wa huwa 'ala kulli shai'in qadeer, Allahumma la mani'a lima a'taita, wa la mu'tiya lima mana'ta, wa la yanfa'u dhal-jaddi minkal-jadd.",
      translation: "None has the right to be worshipped except Allah, alone, without partner, to Him belongs all sovereignty and praise and He is over all things omnipotent. O Allah, none can prevent what You have willed to bestow and none can bestow what You have willed to prevent.",
      count: 1
    }
  ],
  sleep: [
    {
      id: 8,
      arabic: "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا، بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ",
      transliteration: "Bismika Rabbi wada'tu janbi wa bika arfa'uh, fa'in amsakta nafsee farhamha, wa in arsaltaha fahfadhha, bima tahfadhu bihi 'ibadakas-saliheen.",
      translation: "In Your name my Lord, I lie down and in Your name I rise, so if You should take my soul then have mercy upon it, and if You should return my soul then protect it in the manner You do so with Your righteous servants.",
      count: 1
    },
    {
      id: 9,
      arabic: "اللَّهُمَّ بِاسْمِكَ أَمُوتُ وَأَحْيَا",
      transliteration: "Allahumma bismika amootu wa ahya.",
      translation: "O Allah, in Your name I die and I live.",
      count: 1
    }
  ]
};

const CATEGORIES = [
  { id: 'morning', title: 'Morning Azkar', desc: 'Remembrance after Fajr', emoji: '🌅', color: '#64B5F6' },
  { id: 'evening', title: 'Evening Azkar', desc: 'Remembrance after Asr', emoji: '🌇', color: '#BA68C8' },
  { id: 'afterPrayer', title: 'After Prayer', desc: 'Supplications post-Salah', emoji: '🤲', color: '#81C784' },
  { id: 'sleep', title: 'Before Sleep', desc: 'Sunnah before sleeping', emoji: '🛌', color: '#FFB74D' },
];

export default function AzkarScreen() {
  const { colors, typography, shadows, borderRadius } = useTheme();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const renderCategoryList = () => (
    <>
      <Text style={[styles.title, { color: colors.text.primary, fontFamily: typography.fontFamily.bold }]}>Daily Azkar</Text>
      <Text style={[styles.subtitle, { color: colors.text.secondary }]}>Fortify your day with the remembrance of Allah.</Text>

      {CATEGORIES.map((cat) => (
        <TouchableOpacity key={cat.id} activeOpacity={0.7} onPress={() => setActiveCategory(cat.id)}>
          <View
            style={[styles.card, { backgroundColor: colors.surface, borderRadius: borderRadius.xl, ...shadows.sm, borderColor: 'rgba(255,255,255,0.05)', borderWidth: 1 }]}
          >
            <View style={{ marginRight: 20 }}>
              <Text style={{ fontSize: 36 }}>{cat.emoji}</Text>
            </View>
            <View style={styles.cardText}>
              <Text style={[styles.cardTitle, { color: colors.text.primary, fontFamily: typography.fontFamily.bold }]}>{cat.title}</Text>
              <Text style={[styles.cardDesc, { color: colors.text.secondary }]}>{cat.desc}</Text>
            </View>
            <ChevronRight color={colors.text.secondary} size={20} />
          </View>
        </TouchableOpacity>
      ))}
    </>
  );

  const renderAzkarList = () => {
    const category = CATEGORIES.find(c => c.id === activeCategory);
    const azkars = AZKAR_DATA[activeCategory as keyof typeof AZKAR_DATA];

    return (
      <View>
        <TouchableOpacity style={styles.backButton} onPress={() => setActiveCategory(null)}>
          <ArrowLeft color={colors.secondary} size={24} />
          <Text style={[styles.backText, { color: colors.secondary }]}>Back to Categories</Text>
        </TouchableOpacity>

        <Text style={[styles.activeCatTitle, { color: colors.text.primary, fontFamily: typography.fontFamily.bold }]}>{category?.title}</Text>

        {azkars.map((azkar, index) => (
          <View key={azkar.id} style={[styles.azkarCard, { backgroundColor: colors.surface, borderRadius: borderRadius.xl, ...shadows.md, borderColor: 'rgba(255,255,255,0.05)', borderWidth: 1 }]}>
            <View style={styles.azkarHeader}>
              <View style={[styles.countBadge, { backgroundColor: 'rgba(212, 175, 55, 0.15)' }]}>
                <RefreshCw color={colors.secondary} size={14} />
                <Text style={[styles.countText, { color: colors.secondary }]}>{azkar.count}x</Text>
              </View>
            </View>
            
            <Text style={[styles.azkarArabic, { color: colors.text.arabic, fontFamily: typography.fontFamily.arabic }]}>{azkar.arabic}</Text>
            
            <View style={[styles.divider, { backgroundColor: 'rgba(255,255,255,0.05)' }]} />
            
            <Text style={[styles.azkarTransliteration, { color: colors.primary }]}>{azkar.transliteration}</Text>
            <Text style={[styles.azkarTranslation, { color: colors.text.secondary }]}>{azkar.translation}</Text>
          </View>
        ))}
      </View>
    );
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
      {activeCategory ? renderAzkarList() : renderCategoryList()}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 24, paddingTop: 60, paddingBottom: 60 },
  title: { fontSize: 32, marginBottom: 8 },
  subtitle: { fontSize: 16, marginBottom: 32, lineHeight: 24 },
  
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 24,
    marginBottom: 16,
  },
  iconBox: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 20,
  },
  cardText: { flex: 1 },
  cardTitle: { fontSize: 20, marginBottom: 4 },
  cardDesc: { fontSize: 14 },

  // Azkar Detail View
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 24,
  },
  backText: {
    fontSize: 16,
    fontWeight: '600',
  },
  activeCatTitle: {
    fontSize: 28,
    marginBottom: 24,
  },
  azkarCard: {
    padding: 24,
    marginBottom: 20,
  },
  azkarHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginBottom: 16,
  },
  countBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  countText: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  azkarArabic: {
    fontSize: 26,
    lineHeight: 46,
    textAlign: 'right',
  },
  divider: {
    height: 1,
    marginVertical: 16,
  },
  azkarTransliteration: {
    fontSize: 14,
    fontStyle: 'italic',
    marginBottom: 12,
    lineHeight: 22,
  },
  azkarTranslation: {
    fontSize: 15,
    lineHeight: 24,
  },
});
