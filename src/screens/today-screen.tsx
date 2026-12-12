
import { useRouter } from 'expo-router';
import { Check, EllipsisVertical, Leaf, Minus, Pill, Plus, UserRound, X } from 'lucide-react-native';
import { useState } from 'react';
import {
  Alert,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle } from 'react-native-svg';

import { SupplementIcon } from '@/components/supplements/supplement-icon';
import { getSupplementById } from '@/data/supplements';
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
};

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// Circular daily progress indicator
function ProgressRing({ progress }: { progress: number }) {
  const radius = 38;
  const circumference = 2 * Math.PI * radius;

  return (
    <View style={styles.ring}>
      <Svg width={94} height={94} viewBox="0 0 94 94">
        <Circle
          cx={47}
          cy={47}
          r={radius}
          stroke={COLORS.lightSage}
          strokeWidth={9}
          fill="none"
        />

        {progress > 0 && (
          <Circle
            cx={47}
            cy={47}
            r={radius}
            stroke={COLORS.primary}
            strokeWidth={9}
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={
              circumference * (1 - progress / 100)
            }
            strokeLinecap="round"
            rotation={-90}
            origin="47, 47"
            fill="none"
          />
        )}
      </Svg>

      <View style={styles.ringLabel}>
        <Text style={styles.ringPercentage}>
          {progress}%
        </Text>
      </View>
    </View>
  );
}

export default function TodayScreen() {
  const router = useRouter();

  // Read supplements from the shared routine store
  const items = useRoutineStore(state => state.items);

  const removeItem = useRoutineStore(state => state.removeItem);
  const updateItem = useRoutineStore(state => state.updateItem);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editServings, setEditServings] = useState(1);
  const [editTime, setEditTime] = useState(480);
  const [editDays, setEditDays] = useState<number[]>([]);

  const today = new Date();
  const todayKey = toISODate(today);

  const [selectedDate, setSelectedDate] = useState(today);

  // Store completion records separately for each date
  const [takenByDate, setTakenByDate] = useState<
    Record<string, string[]>
  >({});

  const selectedKey = toISODate(selectedDate);
  const isToday = selectedKey === todayKey;
  const isFuture = selectedKey > todayKey;

  function getScheduledItems(date: Date) {
    return items
      .filter(item =>
        item.days.includes(date.getDay()) &&
        item.startDate <= toISODate(date)
      )
      .sort((a, b) => a.timeMinutes - b.timeMinutes);
  }

  const scheduledItems = getScheduledItems(selectedDate);
  const taken = takenByDate[selectedKey] ?? [];

  const completed = scheduledItems.filter(
    item => taken.includes(item.id)
  ).length;

  const total = scheduledItems.length;

  const progress = total > 0
    ? Math.round((completed / total) * 100)
    : 0;

  // Generate Sunday through Saturday
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - today.getDay());

  const week = DAYS.map((day, index) => {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + index);

    return {
      day,
      date,
      key: toISODate(date),
    };
  });

  const hour = today.getHours();

  const greeting =
    hour < 12
      ? 'Good morning'
      : hour < 18
        ? 'Good afternoon'
        : 'Good evening';


function openEdit(id: string) {
  const item = items.find(item => item.id === id);

  if (!item) return;

  setEditServings(item.servings);
  setEditTime(item.timeMinutes);
  setEditDays([...item.days]);
  setEditingId(id);
}

function saveEdit() {
  if (!editingId) return;

  if (editDays.length === 0) {
    Alert.alert(
      'Select a day',
      'Please select at least one repeat day.'
    );
    return;
  }

  updateItem(editingId, {
    servings: editServings,
    timeMinutes: editTime,
    days: [...editDays].sort((a, b) => a - b),
  });

  setEditingId(null);
}

function toggleEditDay(day: number) {
  setEditDays(previous =>
    previous.includes(day)
      ? previous.filter(d => d !== day)
      : [...previous, day]
  );
}

function showSupplementOptions(id: string, name: string) {
  Alert.alert(name, 'Manage your supplement', [
    {
      text: 'Edit supplement',
      onPress: () => openEdit(id),
    },
    {
      text: 'Remove supplement',
      style: 'destructive',
      onPress: () => confirmRemove(id, name),
    },
    {
      text: 'Cancel',
      style: 'cancel',
    },
  ]);
}

  function confirmRemove(id: string, name: string) {
  Alert.alert(
    'Remove supplement?',
    `Are you sure you want to remove ${name} from your routine?`,
    [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => removeItem(id),
      },
    ]
  );
}

  function toggleSupplement(id: string) {
    if (isFuture) return;

    setTakenByDate(previous => {
      const current = previous[selectedKey] ?? [];

      return {
        ...previous,
        [selectedKey]: current.includes(id)
          ? current.filter(item => item !== id)
          : [...current, id],
      };
    });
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
        {/* NutriQ brand header */}
        <View style={styles.header}>
          <View style={styles.brand}>
            <Leaf
              size={29}
              color={COLORS.primary}
              strokeWidth={2}
            />
            <Text style={styles.logo}>NutriQ</Text>
          </View>

          <View style={styles.profile}>
            <UserRound size={21} color={COLORS.dark} />
          </View>
        </View>

        {/* Greeting and date */}
        <Text style={styles.greeting}>{greeting}!</Text>

        <Text style={styles.date}>
          {selectedDate.toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
          })}
        </Text>

        {/* Interactive weekly calendar */}
        <View style={styles.calendar}>
          {week.map(item => {
            const active = selectedKey === item.key;
            const dayItems = getScheduledItems(item.date);
            const dayTaken = takenByDate[item.key] ?? [];

            const count = dayItems.filter(
              supplement => dayTaken.includes(supplement.id)
            ).length;

            const allDone =
              dayItems.length > 0 &&
              count === dayItems.length;

            return (
              <Pressable
                key={item.key}
                accessibilityRole="button"
                accessibilityLabel={item.date.toDateString()}
                accessibilityState={{ selected: active }}
                onPress={() => setSelectedDate(item.date)}
                style={[
                  styles.calendarDay,
                  active && styles.activeDay,
                ]}
              >
                <Text
                  style={[
                    styles.dayName,
                    active && styles.activeDayText,
                  ]}
                >
                  {item.day}
                </Text>

                <Text
                  style={[
                    styles.dayNumber,
                    active && styles.activeDayText,
                  ]}
                >
                  {item.date.getDate()}
                </Text>

                <View
                  style={[
                    styles.calendarDot,
                    {
                      backgroundColor: allDone
                        ? '#A8D5A0'
                        : count > 0
                          ? '#D7B875'
                          : active
                            ? '#719587'
                            : '#D9DDD4',
                    },
                  ]}
                />
              </Pressable>
            );
          })}
        </View>

        {/* Daily progress summary */}
        <View style={styles.progressCard}>
          <ProgressRing progress={progress} />

          <View style={styles.progressDivider} />

          <View style={styles.progressInfo}>
            <Text style={styles.eyebrow}>
              DAILY PROGRESS
            </Text>

            <Text style={styles.progressTitle}>
              {completed} of {total} taken
            </Text>

            <Text style={styles.progressSubtitle}>
              {total === 0
                ? 'Build your daily routine'
                : completed === total
                  ? 'All done for the day!'
                  : `${total - completed} remaining`}
            </Text>
          </View>
        </View>

        {/* Navigate to Add Supplements */}
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/add')}
          style={({ pressed }) => [
            styles.addButton,
            pressed && { opacity: 0.8 },
          ]}
        >
          <Plus size={21} color="#FFFFFF" />

          <Text style={styles.addButtonText}>
            Add Supplements
          </Text>
        </Pressable>

        {/* Daily supplement list */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            {isToday
              ? "Today's supplements"
              : 'Scheduled supplements'}
          </Text>

          <Text style={styles.sectionCount}>
            {completed}/{total}
          </Text>
        </View>

        {/* Empty state for new users */}
        {scheduledItems.length === 0 && (
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <Pill size={30} color={COLORS.primary} />
            </View>

            <Text style={styles.emptyTitle}>
              {items.length === 0
                ? 'Start your wellness journey'
                : 'No supplements scheduled'}
            </Text>

            <Text style={styles.emptyText}>
              {items.length === 0
                ? 'Add your first supplement to build a daily routine and track your progress.'
                : 'There are no supplements scheduled for this date.'}
            </Text>
          </View>
        )}

        {/* Supplements from the shared store */}
        {scheduledItems.map(item => {
          const isTaken = taken.includes(item.id);
          const supplement = getSupplementById(
            item.supplementId
          );

          return (
            <Pressable
              key={item.id}
              disabled={isFuture}
              accessibilityRole="checkbox"
              accessibilityLabel={item.name}
              accessibilityState={{
                checked: isTaken,
                disabled: isFuture,
              }}
              onPress={() => toggleSupplement(item.id)}
              style={[
                styles.supplementCard,
                !isTaken && styles.pendingCard,
              ]}
            >
              <View style={styles.supplementImage}>
                {supplement ? (
                  <SupplementIcon supplement={supplement} />
                ) : (
                  <Pill size={24} color={COLORS.primary} />
                )}
              </View>

              <View style={styles.supplementInfo}>
                <Text style={styles.supplementName}>
                  {item.name}
                </Text>

                <Text style={styles.supplementDetails}>
                  {item.servings}{' '}
                  {item.servings === 1 ? 'serving' : 'servings'}
                  {' · '}
                  {formatTime(item.timeMinutes)}
                </Text>
              </View>

              <View style={styles.status}>
                <View
                  style={[
                    styles.checkCircle,
                    isTaken && styles.checkedCircle,
                  ]}
                >
                  {isTaken && (
                    <Check
                      size={16}
                      color={COLORS.dark}
                      strokeWidth={2.5}
                    />
                  )}
                </View>

                <Text style={styles.statusText}>
                  {isTaken
                    ? 'Taken'
                    : isFuture
                      ? 'Upcoming'
                      : 'Not taken'}
                </Text>
              </View>
              <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Remove ${item.name}`}
                  hitSlop={8}
                  onPress={event => {
                    event.stopPropagation();
                    showSupplementOptions(item.id, item.name);
                  }}
                  style={styles.moreButton}
                  >
                    <EllipsisVertical
                      size={20}
                      color={COLORS.muted}
                    />
              </Pressable>
            </Pressable>
          );
        })}

        <Text style={styles.footer}>
          Small steps. Better habits.
        </Text>
      </ScrollView>

<Modal
  visible={editingId !== null}
  transparent
  animationType="slide"
  onRequestClose={() => setEditingId(null)}
>
  <View style={styles.modalOverlay}>
    <View style={styles.editModal}>
      <View style={styles.modalHandle} />

      <View style={styles.modalHeader}>
        <Text style={styles.modalTitle}>
          Edit supplement
        </Text>

        <Pressable onPress={() => setEditingId(null)}>
          <X size={24} color={COLORS.muted} />
        </Pressable>
      </View>

      <Text style={styles.editSupplementName}>
        {items.find(item => item.id === editingId)?.name}
      </Text>

      <Text style={styles.editLabel}>Servings</Text>

      <View style={styles.editStepper}>
        <Pressable
          style={styles.stepButton}
          onPress={() =>
            setEditServings(value => Math.max(0.5, value - 0.5))
          }
        >
          <Minus size={21} color={COLORS.primary} />
        </Pressable>

        <Text style={styles.stepValue}>{editServings}</Text>

        <Pressable
          style={styles.stepButton}
          onPress={() =>
            setEditServings(value => value + 0.5)
          }
        >
          <Plus size={21} color={COLORS.primary} />
        </Pressable>
      </View>

      <Text style={styles.editLabel}>Scheduled time</Text>

      <View style={styles.editStepper}>
        <Pressable
          style={styles.stepButton}
          onPress={() =>
            setEditTime(value => (value - 15 + 1440) % 1440)
          }
        >
          <Minus size={21} color={COLORS.primary} />
        </Pressable>

        <Text style={styles.stepValue}>
          {formatTime(editTime)}
        </Text>

        <Pressable
          style={styles.stepButton}
          onPress={() =>
            setEditTime(value => (value + 15) % 1440)
          }
        >
          <Plus size={21} color={COLORS.primary} />
        </Pressable>
      </View>

      <View style={styles.repeatHeader}>
        <Text style={styles.editLabel}>Repeat on</Text>

        <Pressable
          onPress={() => setEditDays([0, 1, 2, 3, 4, 5, 6])}
        >
          <Text style={styles.everyDayText}>
            Every day
          </Text>
        </Pressable>
      </View>

      <View style={styles.editDays}>
        {DAYS.map((day, index) => (
          <Pressable
            key={index}
            onPress={() => toggleEditDay(index)}
            style={[
              styles.editDay,
              editDays.includes(index) && styles.editDayActive,
            ]}
          >
            <Text
              style={[
                styles.editDayText,
                editDays.includes(index) && { color: '#FFFFFF' },
              ]}
            >
              {day.slice(0, 2)}
            </Text>
          </Pressable>
        ))}
      </View>

          <Pressable
            style={styles.saveEditButton}
            onPress={saveEdit}
          >
            <Text style={styles.addButtonText}>
              Save changes
            </Text>
          </Pressable>

          <Pressable
            style={styles.cancelEditButton}
            onPress={() => setEditingId(null)}
          >
            <Text style={styles.cancelEditText}>Cancel</Text>
          </Pressable>
        </View>
      </View>
    </Modal>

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
    paddingBottom: 40,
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
    fontSize: 30,
    fontFamily: serif,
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
  greeting: {
    fontSize: 29,
    fontFamily: serif,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 6,
  },
  date: {
    color: COLORS.muted,
    fontSize: 14,
    marginBottom: 20,
  },
  calendar: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 20,
    padding: 6,
    gap: 2,
    marginBottom: 18,
  },
  calendarDay: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 11,
    borderRadius: 14,
    gap: 7,
  },
  activeDay: {
    backgroundColor: COLORS.primary,
  },
  dayName: {
    fontSize: 11,
    color: COLORS.muted,
    fontWeight: '500',
  },
  dayNumber: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.dark,
  },
  activeDayText: {
    color: '#FFFFFF',
  },
  calendarDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  progressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    marginBottom: 18,
    gap: 15,
  },
  ring: {
    width: 94,
    height: 94,
  },
  ringLabel: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringPercentage: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  progressDivider: {
    width: 1,
    height: 65,
    backgroundColor: COLORS.border,
  },
  progressInfo: {
    flex: 1,
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1.2,
    color: COLORS.muted,
    marginBottom: 6,
  },
  progressTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  progressSubtitle: {
    fontSize: 13,
    color: COLORS.muted,
    marginTop: 6,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 30,
    gap: 8,
    marginBottom: 25,
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sectionTitle: {
    flex: 1,
    fontFamily: serif,
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  sectionCount: {
    fontSize: 13,
    color: COLORS.muted,
  },
  supplementCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 17,
    padding: 12,
    marginBottom: 10,
    gap: 12,
  },
  pendingCard: {
    backgroundColor: '#FCF6E9',
    borderColor: '#DCC6A6',
  },
  supplementImage: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.lightSage,
  },
  supplementInfo: {
    flex: 1,
  },
  supplementName: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
  },
  supplementDetails: {
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 5,
  },
  status: {
    width: 57,
    alignItems: 'center',
    gap: 5,
  },
  checkCircle: {
    width: 27,
    height: 27,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#AB9674',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkedCircle: {
    backgroundColor: '#B5D39E',
    borderColor: '#B5D39E',
  },
  moreButton: {
  paddingVertical: 8,
  paddingHorizontal: 2,
  alignItems: 'center',
  justifyContent: 'center',
},
  statusText: {
    fontSize: 10,
    color: COLORS.muted,
  },
  emptyState: {
    alignItems: 'center',
    backgroundColor: COLORS.card,
    padding: 26,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  emptyIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.lightSage,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  emptyTitle: {
    fontFamily: serif,
    fontSize: 19,
    fontWeight: 'bold',
    color: COLORS.dark,
    textAlign: 'center',
  },
  emptyText: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 8,
  },

modalOverlay: {
  flex: 1,
  backgroundColor: 'rgba(0, 0, 0, 0.35)',
  justifyContent: 'flex-end',
},
editModal: {
  backgroundColor: COLORS.background,
  borderTopLeftRadius: 30,
  borderTopRightRadius: 30,
  padding: 24,
  paddingBottom: 40,
},
modalHandle: {
  width: 38,
  height: 4,
  borderRadius: 2,
  backgroundColor: COLORS.sage,
  alignSelf: 'center',
  marginBottom: 22,
},
modalHeader: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
},
modalTitle: {
  fontFamily: serif,
  fontSize: 26,
  fontWeight: 'bold',
  color: COLORS.dark,
},
editSupplementName: {
  fontSize: 16,
  color: COLORS.muted,
  marginTop: 8,
  marginBottom: 24,
},
editLabel: {
  fontSize: 15,
  fontWeight: '600',
  color: COLORS.dark,
  marginBottom: 10,
},
editStepper: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  backgroundColor: COLORS.card,
  borderWidth: 1,
  borderColor: COLORS.border,
  borderRadius: 14,
  padding: 8,
  marginBottom: 24,
},
stepButton: {
  width: 44,
  height: 44,
  borderRadius: 12,
  backgroundColor: COLORS.lightSage,
  alignItems: 'center',
  justifyContent: 'center',
},
stepValue: {
  fontSize: 19,
  fontWeight: '600',
  color: COLORS.dark,
},
repeatHeader: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
},
everyDayText: {
  fontSize: 13,
  color: COLORS.primary,
  fontWeight: '600',
  marginBottom: 10,
},
editDays: {
  flexDirection: 'row',
  gap: 6,
  marginBottom: 28,
},
editDay: {
  flex: 1,
  height: 42,
  borderRadius: 14,
  backgroundColor: COLORS.lightSage,
  alignItems: 'center',
  justifyContent: 'center',
},
editDayActive: {
  backgroundColor: COLORS.primary,
},
editDayText: {
  fontSize: 12,
  fontWeight: '600',
  color: COLORS.dark,
},
saveEditButton: {
  backgroundColor: COLORS.primary,
  borderRadius: 30,
  paddingVertical: 16,
  alignItems: 'center',
},
cancelEditButton: {
  alignItems: 'center',
  paddingTop: 16,
},
cancelEditText: {
  fontSize: 14,
  color: COLORS.muted,
},

  footer: {
    fontFamily: serif,
    fontStyle: 'italic',
    fontSize: 13,
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 20,
  },
});
