import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { Calendar as CalendarIcon, Star, Moon, ChevronLeft, ChevronRight, Info } from 'lucide-react-native';
import { useTheme } from '../../src/theme';

const EVENT_MAP: Record<string, any[]> = {
  '2026-02-18': [{ name: 'Ramadan Begins', desc: 'The holy month of fasting, reflection, and community.', icon: Moon, highlight: true }],
  '2026-03-20': [{ name: 'Eid al-Fitr', desc: 'Festival of Breaking the Fast, marking the end of Ramadan.', icon: Star, highlight: true }],
  '2026-05-27': [{ name: 'Eid al-Adha', desc: 'Festival of Sacrifice, honoring Ibrahim\'s obedience to Allah.', icon: Star, highlight: true }],
  '2026-06-16': [{ name: 'Islamic New Year', desc: 'The beginning of the new Hijri calendar year (1 Muharram).', icon: Moon, highlight: false }],
  '2026-06-25': [{ name: 'Day of Ashura', desc: 'A significant day of fasting and deep reflection (10 Muharram).', icon: Star, highlight: true }],
  '2026-08-25': [{ name: 'Eid Milad-un-Nabi', desc: 'The observance of the Prophet Muhammad\'s (SAW) birthday.', icon: Star, highlight: true }],
};

function getHijriString(date: Date): string {
  try {
    const formatter = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric' });
    return formatter.format(date);
  } catch (e) {
    return "Hijri Unavailable";
  }
}

function formatDateString(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function CalendarScreen() {
  const { colors, typography, spacing, borderRadius, shadows } = useTheme();
  
  // Current calendar view (month/year)
  const [viewDate, setViewDate] = useState(new Date(2026, 5, 1)); // Default to June 2026 for demo purposes
  
  // Currently selected specific day
  const [selectedDate, setSelectedDate] = useState(new Date(2026, 5, 14)); // Jun 14, 2026

  const daysInMonth = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 0).getDate();
  const startDayOfWeek = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1).getDay();

  const handlePrevMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1));
  };

  const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Grid Generation
  const calendarCells = [];
  // Pad beginning
  for (let i = 0; i < startDayOfWeek; i++) {
    calendarCells.push(<View key={`pad-${i}`} style={styles.dayCell} />);
  }
  // Days
  for (let d = 1; d <= daysInMonth; d++) {
    const cellDate = new Date(viewDate.getFullYear(), viewDate.getMonth(), d);
    const dateStr = formatDateString(cellDate);
    const isSelected = selectedDate.getDate() === d && selectedDate.getMonth() === viewDate.getMonth() && selectedDate.getFullYear() === viewDate.getFullYear();
    const hasEvent = !!EVENT_MAP[dateStr];
    
    // Check if it's today
    const today = new Date();
    const isToday = today.getDate() === d && today.getMonth() === viewDate.getMonth() && today.getFullYear() === viewDate.getFullYear();

    calendarCells.push(
      <TouchableOpacity 
        key={`day-${d}`} 
        activeOpacity={0.7}
        onPress={() => setSelectedDate(cellDate)}
        style={[
          styles.dayCell, 
          isSelected && { backgroundColor: colors.secondary, borderRadius: borderRadius.md },
          isToday && !isSelected && { borderWidth: 1, borderColor: colors.secondary, borderRadius: borderRadius.md }
        ]}
      >
        <Text style={[
          styles.dayText, 
          { color: isSelected ? '#000' : colors.text.primary, fontFamily: typography.fontFamily.bold }
        ]}>
          {d}
        </Text>
        {hasEvent && (
          <View style={[styles.eventDot, { backgroundColor: isSelected ? '#000' : colors.secondary }]} />
        )}
      </TouchableOpacity>
    );
  }

  // Selected Date Info
  const selectedDateStr = formatDateString(selectedDate);
  const selectedHijri = getHijriString(selectedDate);
  const selectedEvents = EVENT_MAP[selectedDateStr] || [];

  const formatter = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' });
  const monthTitle = formatter.format(viewDate);

  const selectedFullFormatter = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  const selectedFullTitle = selectedFullFormatter.format(selectedDate);

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
      
      {/* Calendar Card */}
      <View style={[styles.calendarCard, { backgroundColor: colors.surface, borderRadius: borderRadius.xl, ...shadows.md }]}>
        
        {/* Month Navigation */}
        <View style={styles.monthHeader}>
          <TouchableOpacity onPress={handlePrevMonth} style={styles.navBtn}>
            <ChevronLeft color={colors.text.primary} size={24} />
          </TouchableOpacity>
          
          <Text style={[styles.monthTitle, { color: colors.text.primary, fontFamily: typography.fontFamily.bold }]}>
            {monthTitle}
          </Text>
          
          <TouchableOpacity onPress={handleNextMonth} style={styles.navBtn}>
            <ChevronRight color={colors.text.primary} size={24} />
          </TouchableOpacity>
        </View>

        {/* Weekdays Row */}
        <View style={styles.weekdaysRow}>
          {WEEKDAYS.map(wd => (
            <Text key={wd} style={[styles.weekdayText, { color: colors.text.secondary }]}>{wd}</Text>
          ))}
        </View>

        {/* Days Grid */}
        <View style={styles.daysGrid}>
          {calendarCells}
        </View>
      </View>

      {/* Selected Day Details */}
      <View style={styles.detailsSection}>
        <Text style={[styles.sectionTitle, { color: colors.text.primary, fontFamily: typography.fontFamily.bold }]}>Date Details</Text>
        
        <View style={[styles.detailCard, { backgroundColor: colors.surface, borderRadius: borderRadius.xl, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)' }]}>
          <Text style={[styles.detailGregorian, { color: colors.text.primary }]}>{selectedFullTitle}</Text>
          <Text style={[styles.detailHijri, { color: colors.secondary, fontFamily: typography.fontFamily.bold }]}>{selectedHijri} AH</Text>
        </View>

        {selectedEvents.length > 0 ? (
          <View style={styles.eventsContainer}>
            <Text style={[styles.sectionTitle, { color: colors.text.primary, fontFamily: typography.fontFamily.bold, marginTop: 16 }]}>Events on this day</Text>
            {selectedEvents.map((event, idx) => (
              <View 
                key={idx} 
                style={[
                  styles.eventCard, 
                  { backgroundColor: colors.surface, borderRadius: borderRadius.xl },
                  event.highlight && { borderColor: colors.secondary, borderWidth: 1, backgroundColor: 'rgba(212, 175, 55, 0.05)' }
                ]}
              >
                <View style={[styles.iconBox, { backgroundColor: event.highlight ? 'rgba(212, 175, 55, 0.15)' : 'rgba(255,255,255,0.05)' }]}>
                  <event.icon color={event.highlight ? colors.secondary : colors.text.secondary} size={24} />
                </View>
                <View style={styles.eventTextContainer}>
                  <Text style={[styles.eventName, { color: event.highlight ? colors.secondary : colors.text.primary, fontFamily: typography.fontFamily.bold }]}>
                    {event.name}
                  </Text>
                  {event.desc && (
                    <Text style={[styles.eventDesc, { color: colors.text.secondary, marginTop: 4 }]}>
                      {event.desc}
                    </Text>
                  )}
                </View>
              </View>
            ))}
          </View>
        ) : (
          <View style={[styles.noEventBox, { backgroundColor: 'transparent' }]}>
            <Info color={colors.text.secondary} size={20} style={{ marginBottom: 8 }} />
            <Text style={{ color: colors.text.secondary }}>No major Islamic events on this date.</Text>
          </View>
        )}
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingTop: 60, paddingBottom: 60 },
  
  // Calendar Card
  calendarCard: {
    padding: 16,
    marginBottom: 32,
  },
  monthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  navBtn: {
    padding: 8,
  },
  monthTitle: {
    fontSize: 20,
  },
  weekdaysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  weekdayText: {
    width: '14.28%',
    textAlign: 'center',
    fontSize: 13,
    fontWeight: 'bold',
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: '14.28%',
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  dayText: {
    fontSize: 16,
  },
  eventDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    position: 'absolute',
    bottom: 6,
  },

  // Details
  detailsSection: {
    paddingHorizontal: 8,
  },
  sectionTitle: {
    fontSize: 22,
    marginBottom: 16,
  },
  detailCard: {
    padding: 24,
    marginBottom: 16,
  },
  detailGregorian: {
    fontSize: 18,
    marginBottom: 8,
  },
  detailHijri: {
    fontSize: 20,
  },

  // Events
  eventsContainer: {
    gap: 12,
  },
  eventCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  eventTextContainer: {
    flex: 1,
  },
  eventName: {
    fontSize: 18,
  },
  eventDesc: {
    fontSize: 14,
    lineHeight: 20,
  },
  noEventBox: {
    alignItems: 'center',
    paddingVertical: 32,
  },
});
