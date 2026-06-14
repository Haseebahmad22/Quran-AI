import { useState, useEffect } from 'react';

export function usePrayerCountdown() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const PRAYER_TIMES = [
    { key: 'fajr', name: 'Fajr', timeStr: '04:30' },
    { key: 'dhuhr', name: 'Dhuhr', timeStr: '13:15' },
    { key: 'asr', name: 'Asr', timeStr: '17:00' },
    { key: 'maghrib', name: 'Maghrib', timeStr: '19:45' },
    { key: 'isha', name: 'Isha', timeStr: '21:15' },
  ];

  let nextPrayer = PRAYER_TIMES[0];
  let nextPrayerDate = new Date();
  
  for (let i = 0; i < PRAYER_TIMES.length; i++) {
    const [hours, minutes] = PRAYER_TIMES[i].timeStr.split(':').map(Number);
    const prayerDate = new Date();
    prayerDate.setHours(hours, minutes, 0, 0);
    
    if (now < prayerDate) {
      nextPrayer = PRAYER_TIMES[i];
      nextPrayerDate = prayerDate;
      break;
    }
    
    if (i === PRAYER_TIMES.length - 1 && now >= prayerDate) {
      const fajrDate = new Date();
      fajrDate.setDate(fajrDate.getDate() + 1);
      const [fajrHours, fajrMinutes] = PRAYER_TIMES[0].timeStr.split(':').map(Number);
      fajrDate.setHours(fajrHours, fajrMinutes, 0, 0);
      nextPrayer = PRAYER_TIMES[0];
      nextPrayerDate = fajrDate;
    }
  }

  const diffMs = nextPrayerDate.getTime() - now.getTime();
  const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
  const diffMins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
  const diffSecs = Math.floor((diffMs % (1000 * 60)) / 1000);

  const getEmoji = (name: string) => {
    switch(name) {
      case 'Fajr': return '🌅';
      case 'Dhuhr': return '☀️';
      case 'Asr': return '🌤️';
      case 'Maghrib': return '🌇';
      case 'Isha': return '🌙';
      default: return '☀️';
    }
  };

  const formatTimeParts = (tStr: string) => {
    const [h, m] = tStr.split(':').map(Number);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 || 12;
    return { 
      time: `${h12}:${m.toString().padStart(2, '0')}`, 
      period: ampm,
      full: `${h12}:${m.toString().padStart(2, '0')} ${ampm}`
    };
  };

  const timeParts = formatTimeParts(nextPrayer.timeStr);

  const formatShortCountdown = (h: number, m: number) => {
    if (h > 0) return `${h}h ${m}m`;
    return `${m}m`;
  };

  return {
    nextPrayerName: nextPrayer.name,
    nextPrayerEmoji: getEmoji(nextPrayer.name),
    timeText: timeParts.time,
    timePeriod: timeParts.period,
    timeFull: timeParts.full,
    countdownStr: `${String(diffHrs).padStart(2, '0')} : ${String(diffMins).padStart(2, '0')} : ${String(diffSecs).padStart(2, '0')}`,
    countdownShortStr: formatShortCountdown(diffHrs, diffMins),
    currentDateStr: new Intl.DateTimeFormat('en-US', { weekday: 'long', day: 'numeric', month: 'long' }).format(now)
  };
}
