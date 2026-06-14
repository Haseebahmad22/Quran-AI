export interface SurahSummary {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: string;
}

export interface Ayah {
  number: number;
  text: string;
  numberInSurah: number;
  juz: number;
  manzil: number;
  page: number;
  ruku: number;
  hizbQuarter: number;
  sajda: boolean | object;
  audio?: string;
  translation?: string;
}

export interface SurahDetail extends SurahSummary {
  ayahs: Ayah[];
}

const BASE_URL = 'https://api.alquran.cloud/v1';

export const quranApi = {
  /**
   * Fetches the list of all 114 Surahs with metadata.
   */
  async getSurahs(): Promise<SurahSummary[]> {
    const response = await fetch(`${BASE_URL}/surah`);
    if (!response.ok) {
      throw new Error('Failed to fetch Surahs');
    }
    const data = await response.json();
    return data.data;
  },

  /**
   * Fetches a specific Surah with Arabic text, translation, and audio.
   * By default, uses Uthmani script, Sahih International translation, and Mishary Alafasy for audio.
   */
  async getSurah(
    surahNumber: number,
    translationEdition: string = 'en.sahih',
    audioEdition: string = 'ar.alafasy'
  ): Promise<SurahDetail> {
    // We can fetch multiple editions in one call by comma-separating them
    const editions = `quran-uthmani,${translationEdition},${audioEdition}`;
    const response = await fetch(`${BASE_URL}/surah/${surahNumber}/editions/${editions}`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch Surah ${surahNumber}`);
    }
    
    const data = await response.json();
    const editionsData = data.data; // Array of 3 editions (Arabic, Translation, Audio)
    
    if (!editionsData || editionsData.length < 3) {
      throw new Error('Incomplete data received from Qur\'an API');
    }
    
    const arabicEdition = editionsData[0];
    const translationEditionData = editionsData[1];
    const audioEditionData = editionsData[2];
    
    // Merge them into a single SurahDetail object
    const mergedAyahs: Ayah[] = arabicEdition.ayahs.map((ayah: any, index: number) => ({
      ...ayah,
      translation: translationEditionData.ayahs[index].text,
      audio: audioEditionData.ayahs[index].audio,
    }));
    
    return {
      number: arabicEdition.number,
      name: arabicEdition.name,
      englishName: arabicEdition.englishName,
      englishNameTranslation: arabicEdition.englishNameTranslation,
      numberOfAyahs: arabicEdition.numberOfAyahs,
      revelationType: arabicEdition.revelationType,
      ayahs: mergedAyahs,
    };
  },

  async getJuz(
    juzNumber: number,
    translationEdition: string = 'en.sahih',
    audioEdition: string = 'ar.alafasy'
  ): Promise<any> {
    const [arRes, enRes, audioRes] = await Promise.all([
      fetch(`${BASE_URL}/juz/${juzNumber}/quran-uthmani`),
      fetch(`${BASE_URL}/juz/${juzNumber}/${translationEdition}`),
      fetch(`${BASE_URL}/juz/${juzNumber}/${audioEdition}`)
    ]);

    if (!arRes.ok || !enRes.ok || !audioRes.ok) {
      throw new Error(`Failed to fetch Juz ${juzNumber}`);
    }

    const arData = await arRes.json();
    const enData = await enRes.json();
    const audioData = await audioRes.json();

    const mergedAyahs = arData.data.ayahs.map((ayah: any, index: number) => ({
      ...ayah,
      translation: enData.data.ayahs[index].text,
      audio: audioData.data.ayahs[index].audio,
    }));

    return {
      number: arData.data.number,
      ayahs: mergedAyahs,
      surahs: arData.data.surahs,
    };
  }
};
