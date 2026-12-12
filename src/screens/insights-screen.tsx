
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Flame,
  Info,
  Leaf,
  Pill,
  ShieldAlert,
  Sparkles,
  UserRound,
} from 'lucide-react-native';
import { useState } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle } from 'react-native-svg';

import { useRoutineStore } from '@/store/routine-store';
import { formatTime, toISODate } from '@/utils/schedule';

const COLORS = {
  primary: '#2F5D4E',
  dark: '#193C30',
  background: '#F8F7F2',
  card: '#FFFDF8',
  sage: '#A8BBA2',
  lightSage: '#E7EDDF',
  cream: '#F3EBD6',
  text: '#212923',
  muted: '#758075',
  border: '#E8E4DB',
  gold: '#B48B48',
};

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function ConsistencyRing({ progress }: { progress: number }) {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;

  return (
    <View style={styles.ring}>
      <Svg width={90} height={90} viewBox="0 0 90 90">
        <Circle
          cx={45}
          cy={45}
          r={radius}
          stroke="#648D7C"
          strokeWidth={8}
          fill="none"
        />

        {progress > 0 && (
          <Circle
            cx={45}
            cy={45}
            r={radius}
            stroke="#DCEAD4"
            strokeWidth={8}
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={
              circumference * (1 - progress / 100)
            }
            strokeLinecap="round"
            rotation={-90}
            origin="45, 45"
            fill="none"
          />
        )}
      </Svg>

      <View style={styles.ringCenter}>
        <Check size={30} color="#FFFFFF" />
      </View>
    </View>
  );
}

export default function InsightsScreen() {
  const items = useRoutineStore(state => state.items);
  const takenByDate = useRoutineStore(state => state.takenByDate);

  const today = new Date();
  const todayKey = toISODate(today);

  const [weekOffset, setWeekOffset] = useState(0);
  const [selectedDay, setSelectedDay] = useState(today.getDay());
  const [showRoutine, setShowRoutine] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  // Retrieve the supplement schedule for a specific date.
  function getDayStats(date: Date) {
    const key = toISODate(date);

    const scheduled = items.filter(
      item =>
        item.days.includes(date.getDay()) &&
        item.startDate <= key
    );

    const taken = takenByDate[key] ?? [];

    const completed = scheduled.filter(
      item => taken.includes(item.id)
    ).length;

    return {
      date,
      key,
      total: scheduled.length,
      completed,
      future: key > todayKey,
      progress:
        scheduled.length > 0
          ? Math.round((completed / scheduled.length) * 100)
          : 0,
    };
  }

  // Generate the selected Sunday–Saturday week.
  const weekStart = new Date(today);

  weekStart.setDate(
    today.getDate() - today.getDay() + weekOffset * 7
  );

  const week = DAYS.map((day, index) => {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + index);

    return {
      day,
      ...getDayStats(date),
    };
  });

  // Future dates do not count against adherence.
  const elapsedDays = week.filter(day => !day.future);

  const weeklyTotal = elapsedDays.reduce(
    (sum, day) => sum + day.total,
    0
  );

  const weeklyCompleted = elapsedDays.reduce(
    (sum, day) => sum + day.completed,
    0
  );

  const weeklyProgress =
    weeklyTotal > 0
      ? Math.round((weeklyCompleted / weeklyTotal) * 100)
      : 0;

  const selectedStats = week[selectedDay];

  // Calculate consecutive completed routine days.
  function calculateStreak() {
    let streak = 0;
    const date = new Date(today);

    if (items.length === 0) return 0;

    const earliestStart = items
      .map(item => item.startDate)
      .sort()[0];

    const currentStats = getDayStats(date);

    // An unfinished day today does not break yesterday's streak.
    if (
      currentStats.total === 0 ||
      currentStats.completed !== currentStats.total
    ) {
      date.setDate(date.getDate() - 1);
    }

    while (toISODate(date) >= earliestStart) {
      const stats = getDayStats(date);

      if (stats.total > 0) {
        if (stats.completed !== stats.total) break;

        streak++;
      }

      date.setDate(date.getDate() - 1);
    }

    return streak;
  }

  const streak = calculateStreak();

  const activeItems = items.filter(
    item => item.startDate <= todayKey
  );

  // Detect repeated supplement products.
  const repeatedProducts = items.filter(
    (item, index) =>
      items.findIndex(
        other => other.supplementId === item.supplementId
      ) !== index
  );

  const weekLabel =
    `${week[0].date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    })} – ${week[6].date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    })}`;

  function changeWeek(direction: number) {
    setWeekOffset(previous =>
      Math.min(0, previous + direction)
    );
  }

  function getRoutineMessage() {
    if (items.length === 0) {
      return 'Add supplements to your routine to begin discovering your tracking patterns.';
    }

    if (weeklyTotal === 0) {
      return 'There are no scheduled supplements to track for this period yet.';
    }

    if (weeklyProgress === 100) {
      return 'You have completed all your scheduled supplements so far this week.';
    }

    if (weeklyProgress >= 75) {
      return 'You have completed most of your scheduled routine this week. Keep tracking to build consistent habits.';
    }

    if (weeklyProgress >= 50) {
      return 'You are making progress with your routine. Consider choosing scheduled times that fit your daily habits.';
    }

    return 'You have some incomplete supplement check-offs this week. Review your schedule and find a routine that works for you.';
  }

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={['top', 'left', 'right']}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Brand header */}
        <View style={styles.header}>
          <View style={styles.brand}>
            <Leaf size={29} color={COLORS.primary} />
            <Text style={styles.logo}>NutriQ</Text>
          </View>

          <View style={styles.profile}>
            <UserRound size={21} color={COLORS.dark} />
          </View>
        </View>

        <Text style={styles.pageTitle}>Your insights</Text>

        <Text style={styles.subtitle}>
          Understand your routine. Build better habits.
        </Text>

        {/* Weekly consistency summary */}
        <View style={styles.consistencyCard}>
          <View style={styles.consistencyContent}>
            <Text style={styles.consistencyLabel}>
              WEEKLY CONSISTENCY
            </Text>

            <Text style={styles.percentage}>
              {weeklyTotal > 0 ? `${weeklyProgress}%` : '—'}
            </Text>

            <Text style={styles.consistencyDetail}>
              {weeklyCompleted} of {weeklyTotal} scheduled
            </Text>

            <Text style={styles.consistencyDetail}>
              supplements taken
            </Text>
          </View>

          <ConsistencyRing progress={weeklyProgress} />
        </View>

        {/* Weekly activity chart */}
        <View style={styles.chartCard}>
          <Text style={styles.sectionTitle}>
            Your weekly activity
          </Text>

          <View style={styles.weekNavigation}>
            <Pressable
              accessibilityLabel="Previous week"
              style={styles.arrowButton}
              onPress={() => changeWeek(-1)}
            >
              <ChevronLeft size={21} color={COLORS.primary} />
            </Pressable>

            <Pressable
              onPress={() => {
                setWeekOffset(0);
                setSelectedDay(today.getDay());
              }}
            >
              <Text style={styles.weekLabel}>{weekLabel}</Text>

              <Text style={styles.weekCaption}>
                {weekOffset === 0
                  ? 'This week'
                  : 'Tap to return to this week'}
              </Text>
            </Pressable>

            <Pressable
              accessibilityLabel="Next week"
              disabled={weekOffset === 0}
              onPress={() => changeWeek(1)}
              style={[
                styles.arrowButton,
                weekOffset === 0 && { opacity: 0.3 },
              ]}
            >
              <ChevronRight size={21} color={COLORS.primary} />
            </Pressable>
          </View>

          <View style={styles.chart}>
            {week.map((day, index) => {
              const active = selectedDay === index;

              return (
                <Pressable
                  key={day.key}
                  accessibilityRole="button"
                  accessibilityLabel={
                    `${day.day}, ${day.progress}% completed`
                  }
                  accessibilityState={{ selected: active }}
                  onPress={() => setSelectedDay(index)}
                  style={styles.barColumn}
                >
                  <Text style={styles.barPercentage}>
                    {day.future || day.total === 0
                      ? '—'
                      : `${day.progress}%`}
                  </Text>

                  <View
                    style={[
                      styles.barTrack,
                      active && styles.selectedTrack,
                      day.future && { opacity: 0.45 },
                    ]}
                  >
                    <View
                      style={[
                        styles.barFill,
                        {
                          height: `${day.progress}%`,
                          backgroundColor: active
                            ? COLORS.dark
                            : COLORS.primary,
                        },
                      ]}
                    />
                  </View>

                  <Text
                    style={[
                      styles.barLabel,
                      active && styles.selectedBarLabel,
                    ]}
                  >
                    {day.day}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.chartDetail}>
            <Text style={styles.chartDetailDate}>
              {selectedStats.date.toLocaleDateString(
                'en-US',
                {
                  weekday: 'long',
                  month: 'short',
                  day: 'numeric',
                }
              )}
            </Text>

            <Text style={styles.chartDetailText}>
              {selectedStats.future
                ? 'Upcoming'
                : selectedStats.total === 0
                  ? 'Nothing scheduled'
                  : `${selectedStats.completed} of ${selectedStats.total} taken`}
            </Text>
          </View>
        </View>

        {/* Streak and active supplement statistics */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <View style={styles.streakIcon}>
              <Flame size={24} color={COLORS.gold} />
            </View>

            <Text style={styles.statValue}>
              {streak} {streak === 1 ? 'day' : 'days'}
            </Text>

            <Text style={styles.statLabel}>
              Current streak
            </Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.activeIcon}>
              <Pill size={24} color={COLORS.primary} />
            </View>

            <Text style={styles.statValue}>
              {activeItems.length}
            </Text>

            <Text style={styles.statLabel}>
              Active supplements
            </Text>
          </View>
        </View>

        {/* Routine observations */}
        <Text style={styles.sectionHeading}>
          Routine insights
        </Text>

        <View style={styles.insightCard}>
          <View style={styles.insightHeader}>
            <Sparkles size={23} color={COLORS.primary} />

            <Text style={styles.insightTitle}>
              Your routine at a glance
            </Text>
          </View>

          <Text style={styles.insightText}>
            {getRoutineMessage()}
          </Text>
        </View>

        {/* Duplicate product review */}
        <View style={styles.overlapCard}>
          <View style={styles.insightHeader}>
            <ShieldAlert size={23} color="#94733B" />

            <Text style={styles.insightTitle}>
              Supplement overlap
            </Text>
          </View>

          <Text style={styles.insightText}>
            {items.length === 0
              ? 'Add supplements to begin reviewing your routine.'
              : repeatedProducts.length > 0
                ? 'Some supplement products appear more than once in your routine. Review their schedules and serving counts.'
                : 'No repeated supplement products detected.'}
          </Text>

          {repeatedProducts.length > 0 && (
            <Text style={styles.overlapNames}>
              {Array.from(
                new Set(repeatedProducts.map(item => item.name))
              ).join(', ')}
            </Text>
          )}

          <Text style={styles.disclaimer}>
            This checks repeated products only, not
            ingredient interactions or dosage safety.
          </Text>
        </View>

        {/* Expandable supplement overview */}
        <View style={styles.routineCard}>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ expanded: showRoutine }}
            onPress={() => setShowRoutine(previous => !previous)}
            style={styles.routineHeader}
          >
            <View style={styles.activeIcon}>
              <Pill size={23} color={COLORS.primary} />
            </View>

            <View style={styles.routineHeaderText}>
              <Text style={styles.insightTitle}>
                Know your supplements
              </Text>

              <Text style={styles.smallText}>
                Explore your current routine
              </Text>
            </View>

            <View
              style={{
                transform: [
                  { rotate: showRoutine ? '90deg' : '0deg' },
                ],
              }}
            >
              <ChevronRight size={21} color={COLORS.primary} />
            </View>
          </Pressable>

          {showRoutine && (
            <View style={styles.routineList}>
              {items.length === 0 ? (
                <Text style={styles.smallText}>
                  No supplements added yet.
                </Text>
              ) : (
                items.map(item => (
                  <View key={item.id} style={styles.routineItem}>
                    <Pill size={20} color={COLORS.primary} />

                    <View style={styles.routineItemText}>
                      <Text style={styles.routineName}>
                        {item.name}
                      </Text>

                      <Text style={styles.smallText}>
                        {item.servings}{' '}
                        {item.servings === 1
                          ? 'serving'
                          : 'servings'}
                        {' · '}
                        {formatTime(item.timeMinutes)}
                      </Text>

                      <Text style={styles.smallText}>
                        {item.days.length === 7
                          ? 'Every day'
                          : [...item.days]
                              .sort((a, b) => a - b)
                              .map(day => DAYS[day])
                              .join(', ')}
                      </Text>
                    </View>
                  </View>
                ))
              )}
            </View>
          )}
        </View>

        {/* Information and disclaimer */}
        <Pressable
          onPress={() => setShowInfo(previous => !previous)}
          style={styles.infoButton}
        >
          <Info size={17} color={COLORS.muted} />

          <Text style={styles.infoText}>
            About your insights
          </Text>

          <ChevronRight
            size={16}
            color={COLORS.muted}
            style={{
              transform: [
                { rotate: showInfo ? '90deg' : '0deg' },
              ],
            }}
          />
        </Pressable>

        {showInfo && (
          <View style={styles.infoCard}>
            <Text style={styles.disclaimer}>
              Insights are calculated using your current
              supplement schedule and completion check-offs.
              Future days are excluded from adherence.
              Streaks count completed scheduled days, skipping
              days with nothing scheduled.
              Editing or removing a supplement may change
              historical statistics. Prototype data resets
              when the app restarts.
            </Text>

            <Text style={styles.disclaimer}>
              NutriQ provides tracking and educational
              information, not medical advice. Consult a
              healthcare professional regarding supplement
              safety, dosage, and interactions.
            </Text>
          </View>
        )}

        <Text style={styles.footer}>
          Better habits begin with awareness.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const serif = Platform.OS === 'ios' ? 'Georgia' : 'serif';

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 110,
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  logo: {
    fontFamily: serif,
    fontSize: 30,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  profile: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.lightSage,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pageTitle: {
    fontFamily: serif,
    fontSize: 30,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.muted,
    lineHeight: 21,
    marginBottom: 22,
  },
  consistencyCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 24,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    gap: 12,
  },
  consistencyContent: {
    flex: 1,
  },
  consistencyLabel: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1.3,
    color: '#DCEAD4',
  },
  percentage: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginVertical: 4,
  },
  consistencyDetail: {
    fontSize: 12,
    lineHeight: 18,
    color: '#DCEAD4',
  },
  ring: {
    width: 90,
    height: 90,
  },
  ringCenter: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chartCard: {
    backgroundColor: COLORS.card,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 17,
    marginBottom: 16,
  },
  sectionTitle: {
    fontFamily: serif,
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 16,
  },
  weekNavigation: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  arrowButton: {
    width: 32,
    height: 32,
    backgroundColor: COLORS.lightSage,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  weekLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.dark,
    textAlign: 'center',
  },
  weekCaption: {
    fontSize: 10,
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 4,
  },
  chart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 5,
    marginBottom: 18,
  },
  barColumn: {
    flex: 1,
    alignItems: 'center',
    gap: 8,
  },
  barPercentage: {
    fontSize: 10,
    fontWeight: '500',
    color: COLORS.muted,
  },
  barTrack: {
    height: 105,
    width: '75%',
    maxWidth: 30,
    borderRadius: 8,
    backgroundColor: COLORS.lightSage,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  selectedTrack: {
    backgroundColor: '#D5E1CF',
  },
  barFill: {
    width: '100%',
    borderRadius: 8,
  },
  barLabel: {
    fontSize: 10,
    color: COLORS.muted,
  },
  selectedBarLabel: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  chartDetail: {
    backgroundColor: COLORS.background,
    padding: 12,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  chartDetailDate: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.dark,
  },
  chartDetailText: {
    fontSize: 11,
    color: COLORS.muted,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 19,
    padding: 16,
  },
  streakIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: COLORS.cream,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  activeIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: COLORS.lightSage,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: {
    fontSize: 27,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginTop: 10,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 5,
  },
  sectionHeading: {
    fontFamily: serif,
    fontSize: 23,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 13,
  },
  insightCard: {
    backgroundColor: COLORS.lightSage,
    borderRadius: 18,
    padding: 17,
    marginBottom: 12,
  },
  insightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 9,
  },
  insightTitle: {
    flexShrink: 1,
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.dark,
  },
  insightText: {
    fontSize: 13,
    lineHeight: 21,
    color: COLORS.text,
  },
  overlapCard: {
    backgroundColor: COLORS.cream,
    borderRadius: 18,
    padding: 17,
    marginBottom: 12,
  },
  overlapNames: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.dark,
    marginTop: 10,
  },
  disclaimer: {
    fontSize: 11,
    lineHeight: 18,
    color: '#667066',
    marginTop: 10,
  },
  routineCard: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 15,
  },
  routineHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  routineHeaderText: {
    flex: 1,
    gap: 4,
  },
  smallText: {
    fontSize: 12,
    color: COLORS.muted,
    lineHeight: 18,
  },
  routineList: {
    marginTop: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  routineItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  routineItemText: {
    flex: 1,
  },
  routineName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.dark,
    marginBottom: 4,
  },
  infoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingVertical: 12,
  },
  infoText: {
    fontSize: 12,
    color: COLORS.muted,
  },
  infoCard: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 15,
  },
  footer: {
    fontFamily: serif,
    fontSize: 13,
    fontStyle: 'italic',
    textAlign: 'center',
    color: COLORS.muted,
    marginTop: 18,
  },
});
