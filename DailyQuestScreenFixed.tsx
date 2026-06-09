import React, { useMemo, useRef, useState } from 'react';
import { Animated, Dimensions, PanResponder, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { playPenaltySiren, playQuestAlert } from './audio';
import { useHunterStore } from './hunterStore';
import { SystemTheme, StatCategory } from './theme';

type QuestStatus = 'todo' | 'done' | 'skipped';

type DailyQuest = {
id: string;
title: string;
subtitle: string;
category: StatCategory;
difficultyStars: 1 | 2 | 3 | 4 | 5;
status: QuestStatus;
reward: number;
};

const DAILY_QUEST_DATA: Omit<DailyQuest, 'status'>[] = [
{
id: 'daily_pushups',
title: '100 Push-ups',
subtitle: 'Train your upper body until your muscles scream.',
category: 'Strength',
difficultyStars: 3,
reward: 1,
},
{
id: 'daily_run',
title: '10 KM Run',
subtitle: 'Run until your lungs give out to build boundless stamina.',
category: 'Agility',
difficultyStars: 5,
reward: 1,
},
{
id: 'daily_learning',
title: 'Daily Learning',
subtitle: 'Expand your mind, outsmart the Monarchs.',
category: 'Intelligence',
difficultyStars: 2,
reward: 1,
},
];

const FILTERS: Array<'todo' | 'done' | 'skipped'> = ['todo', 'done', 'skipped'];
const SCREEN_WIDTH = Dimensions.get('window').width;
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.18;

function getCategoryColor(category: StatCategory): string {
if (category === 'Strength') return '#EF4444';
if (category === 'Agility') return '#22D3EE';
if (category === 'Intelligence') return '#A78BFA';
if (category === 'Perception') return '#A3E635';
return '#34D399';
}

function QuestCard({ quest, onSwipeComplete, onSwipeSkip }: { quest: DailyQuest; onSwipeComplete: (id: string) => void; onSwipeSkip: (id: string) => void; }) {
const translateX = useRef(new Animated.Value(0)).current;
const opacity = useRef(new Animated.Value(1)).current;
const actionColor = getCategoryColor(quest.category);

const panResponder = useMemo(
() =>
PanResponder.create({
onMoveShouldSetPanResponder: (_, gesture) => Math.abs(gesture.dx) > Math.abs(gesture.dy) && Math.abs(gesture.dx) > 8,
onPanResponderMove: (_, gesture) => {
translateX.setValue(Math.max(-SCREEN_WIDTH * 0.32, Math.min(SCREEN_WIDTH * 0.32, gesture.dx)));
},
onPanResponderRelease: (_, gesture) => {
if (gesture.dx > SWIPE_THRESHOLD) {
Animated.timing(translateX, { toValue: SCREEN_WIDTH, duration: 180, useNativeDriver: true }).start(() => {
onSwipeComplete(quest.id);
translateX.setValue(0);
opacity.setValue(1);
});
return;
}
if (gesture.dx < -SWIPE_THRESHOLD) {
Animated.timing(translateX, { toValue: -SCREEN_WIDTH, duration: 180, useNativeDriver: true }).start(() => {
onSwipeSkip(quest.id);
translateX.setValue(0);
opacity.setValue(1);
});
return;
}
Animated.spring(translateX, { toValue: 0, useNativeDriver: true, tension: 70, friction: 10 }).start();
},
}),
[onSwipeComplete, onSwipeSkip, quest.id, opacity, translateX]
);

const isDone = quest.status === 'done';
const isSkipped = quest.status === 'skipped';

return (
<Animated.View style={[styles.cardWrap, { opacity, transform: [{ translateX }] }]} {...panResponder.panHandlers}>
<View style={[styles.card, isDone && styles.doneCard, isSkipped && styles.skippedCard]}>
<View style={styles.cardTopRow}>
<View style={styles.titleBlock}>
<Text style={styles.taskTitle}>{quest.title}</Text>
<Text style={styles.taskSubtitle}>{quest.subtitle}</Text>
</View>
<View style={[styles.badge, { borderColor: actionColor }]}>
<Text style={[styles.badgeText, { color: actionColor }]}>{quest.category.toUpperCase()}</Text>
</View>
</View>
<View style={styles.metaRow}>
<View style={styles.starsRow}>
{Array.from({ length: 5 }).map((_, index) => (
<Text key={index} style={[styles.star, { color: index < quest.difficultyStars ? SystemTheme.colors.neonBlue : SystemTheme.colors.textSecondary }]}>
★
</Text>
))}
</View>
<Text style={[styles.reward, { color: actionColor }]}>+{quest.reward} {quest.category}</Text>
</View>
{isDone && <Text style={[styles.stateTag, { color: SystemTheme.colors.neonBlue }]}>RECORDED</Text>}
{isSkipped && <Text style={[styles.stateTag, { color: SystemTheme.colors.crimsonRed }]}>SKIPPED</Text>}
{!isDone && !isSkipped && <Text style={styles.hint}>Swipe right to complete. Swipe left to skip.</Text>}
</View>
</Animated.View>
);
}

export function DailyQuestScreen() {
const [quests, setQuests] = useState<DailyQuest[]>(DAILY_QUEST_DATA.map(item => ({ ...item, status: 'todo' as const })));
const [activeFilter, setActiveFilter] = useState<'todo' | 'done' | 'skipped'>('todo');
const setStoreState = useHunterStore.setState;

const visibleQuests = quests.filter(quest => quest.status === activeFilter);

const updateProfileStat = (category: StatCategory, reward: number, status: QuestStatus, title: string) => {
setStoreState(state => {
const current = state.profile;
if (!current) return state;
if (status === 'done') {
return {
...state,
profile: {
...current,
strength: current.strength + (category === 'Strength' ? reward : 0),
agility: current.agility + (category === 'Agility' ? reward : 0),
intelligence: current.intelligence + (category === 'Intelligence' ? reward : 0),
perception: current.perception + (category === 'Perception' ? reward : 0),
vitality: current.vitality + (category === 'Vitality' ? reward : 0),
totalXP: current.totalXP + reward * 25,
},
};
}
return state;
});
if (status === 'done') {
useHunterStore.getState().addNotification({
type: 'quest',
title: '⚡ QUEST RECORDED',
message: `${title} granted ${reward} ${category}.`,
});
return;
}
playPenaltySiren();
useHunterStore.getState().addNotification({
type: 'warning',
title: '⚠ TASK SKIPPED',
message: `${title} was skipped. Penalty response initialized.`,
});
};

const handleSwipeComplete = async (id: string) => {
const quest = quests.find(item => item.id === id);
if (!quest || quest.status !== 'todo') return;
await playQuestAlert();
setQuests(prev => prev.map(item => item.id === id ? { ...item, status: 'done' as const } : item));
updateProfileStat(quest.category, quest.reward, 'done', quest.title);
};

const handleSwipeSkip = async (id: string) => {
const quest = quests.find(item => item.id === id);
if (!quest || quest.status !== 'todo') return;
await playPenaltySiren();
setQuests(prev => prev.map(item => item.id === id ? { ...item, status: 'skipped' as const } : item));
updateProfileStat(quest.category, 0, 'skipped', quest.title);
};

return (
<View style={styles.screen}>
<View style={styles.headerPlate}>
<Text style={styles.dayText}>Day 15/66</Text>
</View>
<View style={styles.filterBar}>
{FILTERS.map(filter => {
const active = activeFilter === filter;
return (
<Pressable key={filter} onPress={() => setActiveFilter(filter)} style={[styles.filterChip, active && styles.filterChipActive]}>
<Text style={[styles.filterText, active && styles.filterTextActive]}>{filter === 'todo' ? 'To-do' : filter === 'done' ? 'Done' : 'Skipped'}</Text>
</Pressable>
);
})}
</View>
<ScrollView style={styles.list} contentContainerStyle={styles.listContent} showsVerticalScrollIndicator={false}>
{visibleQuests.map(quest => (
<QuestCard key={quest.id} quest={quest} onSwipeComplete={handleSwipeComplete} onSwipeSkip={handleSwipeSkip} />
))}
</ScrollView>
</View>
);
}

const styles = StyleSheet.create({
screen: {
flex: 1,
backgroundColor: 'transparent',
paddingHorizontal: 12,
paddingTop: 10,
paddingBottom: 0,
},
headerPlate: {
borderWidth: 1,
borderColor: 'rgba(63,175,255,0.34)',
backgroundColor: 'rgba(6,15,30,0.94)',
borderRadius: 18,
paddingVertical: 18,
paddingHorizontal: 16,
marginBottom: 10,
},
dayText: {
color: SystemTheme.colors.textPrimary,
fontFamily: SystemTheme.fonts.display,
fontSize: 20,
letterSpacing: 0.8,
textAlign: 'center',
},
filterBar: {
flexDirection: 'row',
gap: 8,
marginBottom: 10,
},
filterChip: {
flex: 1,
paddingVertical: 12,
borderRadius: 16,
borderWidth: 1,
borderColor: 'rgba(57,189,255,0.14)',
backgroundColor: 'rgba(8,15,28,0.94)',
alignItems: 'center',
},
filterChipActive: {
borderColor: 'rgba(0,229,255,0.72)',
backgroundColor: 'rgba(0,229,255,0.08)',
},
filterText: {
color: SystemTheme.colors.textSecondary,
fontFamily: SystemTheme.fonts.heading,
fontSize: 13,
letterSpacing: 0.4,
},
filterTextActive: {
color: SystemTheme.colors.neonBlue,
},
list: {
flex: 1,
},
listContent: {
paddingBottom: 28,
},
cardWrap: {
marginBottom: 10,
},
card: {
backgroundColor: 'rgba(10,15,27,0.96)',
borderWidth: 1,
borderColor: 'rgba(57,189,255,0.14)',
borderRadius: 22,
padding: 18,
overflow: 'hidden',
},
doneCard: {
borderColor: 'rgba(0,229,255,0.28)',
opacity: 0.92,
},
skippedCard: {
borderColor: 'rgba(255,0,60,0.42)',
backgroundColor: 'rgba(45,10,20,0.94)',
},
cardTopRow: {
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'flex-start',
gap: 12,
},
titleBlock: {
flex: 1,
},
taskTitle: {
color: SystemTheme.colors.textPrimary,
fontFamily: SystemTheme.fonts.display,
fontSize: 17,
letterSpacing: 0.3,
marginBottom: 8,
},
taskSubtitle: {
color: SystemTheme.colors.textSecondary,
fontFamily: SystemTheme.fonts.body,
fontSize: 12,
lineHeight: 17,
},
badge: {
borderWidth: 1,
borderRadius: 999,
paddingHorizontal: 12,
paddingVertical: 6,
alignSelf: 'flex-start',
backgroundColor: 'rgba(255,255,255,0.02)',
},
badgeText: {
fontFamily: SystemTheme.fonts.heading,
fontSize: 10,
letterSpacing: 1.2,
},
metaRow: {
marginTop: 18,
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'center',
},
starsRow: {
flexDirection: 'row',
gap: 3,
},
star: {
fontSize: 11,
},
reward: {
fontFamily: SystemTheme.fonts.heading,
fontSize: 12,
letterSpacing: 0.4,
},
hint: {
marginTop: 18,
color: SystemTheme.colors.textSecondary,
fontFamily: SystemTheme.fonts.body,
fontSize: 11,
letterSpacing: 0.2,
},
stateTag: {
marginTop: 12,
fontFamily: SystemTheme.fonts.display,
fontSize: 11,
letterSpacing: 0.8,
},
});
