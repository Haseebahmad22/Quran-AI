interface CitedRef {
  surahNumber: number;
  ayahNumber: number;
  textAr: string;
  translation: string;
  surahName: string;
}

export interface FallbackResponse {
  text: string;
  citedRefs?: CitedRef[];
}

const OFFLINE_KNOWLEDGE_BASE: Record<string, FallbackResponse> = {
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

/**
 * Returns a rich fallback response when the edge function is unreachable or offline.
 */
export function getOfflineFallbackResponse(query: string): FallbackResponse {
  const normalizedQuery = query.trim();
  const response = OFFLINE_KNOWLEDGE_BASE[normalizedQuery];
  
  if (response) {
    return response;
  }
  
  return {
    text: "I am currently in offline mode and cannot reach the main server. However, I have cached responses ready for the quick prompts above. Please try one of those to see a rich response!"
  };
}
