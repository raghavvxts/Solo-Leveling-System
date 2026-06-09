import React, { useRef, useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { Task } from './types';
import { SystemTheme, StatCategory } from './theme';
import { useHunterStore } from './hunterStore';

interface QuestCardProps {
quest: Task;
}

function getCategoryIcon(cat: StatCategory): string {
const icons: Record<StatCategory, string> = {
Strength: '⚔️',
Agility: '💨',
Intelligence: '📖',
Perception: '👁',
Vitality: '💧',
};
return icons[cat];
}

function getCategoryColor(cat: StatCategory): string {
const c = SystemTheme.colors;
const map: Record<StatCategory, string> = {
Strength: '#EF4444',
Agility: '#22D3EE',
Intelligence: '#818CF8',
Perception: '#A3E635',
Vitality: '#34D399',
};
return map[cat];
}

function StarRating({ count, category }: { count: number; category: StatCategory }) {
const color = getCategoryColor(category);
return (
<View style={starStyles.row}>
{Array.from({ length: 5 }).map((_, i) => (
<Text key={i} style={[starStyles.star, { color: i < count ? color : SystemTheme.colors.textSecondary }]}>
★
</Text>
))}
</View>
);
}

const starStyles = StyleSheet.create({
row: { flexDirection: 'row', gap: 2 },
star: { fontSize: 10 },
});

export function QuestCard({ quest }: QuestCardProps) {
const { completeTask, skipTask } = useHunterStore();
const scaleAnim = useRef(new Animated.Value(1)).current;
const flashAnim = useRef(new Animated.Value(0)).current;
const categoryColor = getCategoryColor(quest.category);
const isDone = quest.status === 'done';
const isSkipped = quest.status === 'skipped';
const isPending = quest.status === 'todo';

const handleComplete = useCallback(() => {
Animated.sequence([
Animated.timing(scaleAnim, { toValue: 0.95, duration: 80, useNativeDriver: true }),
Animated.timing(scaleAnim, { toValue: 1.04, duration: 120, useNativeDriver: true }),
Animated.timing(scaleAnim, { toValue: 1, duration: 100, useNativeDriver: true }),
]).start();
Animated.timing(flashAnim, { toValue: 1, duration: 200, useNativeDriver: true }).start(() => {
Animated.timing(flashAnim, { toValue: 0, duration: 400, useNativeDriver: true }).start();
});
completeTask(quest.id);
}, [quest.id]);

const handleSkip = useCallback(() => {
Animated.timing(scaleAnim, { toValue: 0.97, duration: 150, useNativeDriver: true }).start(() => {
Animated.timing(scaleAnim, { toValue: 1, duration: 100, useNativeDriver: true }).start();
});
skipTask(quest.id);
}, [quest.id]);

const borderColor = isDone
? categoryColor
: isSkipped
? SystemTheme.colors.crimsonDim
: `${categoryColor}44`;

const rewardText = Object.entries(quest.statReward)
.map(([stat, val]) => `+${val} ${stat}`)
.join(' / ');

return (
<Animated.View style={[
styles.container,
{ transform: [{ scale: scaleAnim }], borderColor },
isDone && styles.doneContainer,
isSkipped && styles.skippedContainer,
]}>
<Animated.View style={[styles.completionFlash, { opacity: flashAnim, backgroundColor: categoryColor }]} />
<View style={styles.header}>
<View style={styles.headerLeft}>
{quest.isMandatory && (
<View style={styles.mandatoryBadge}>
<Text style={styles.mandatoryText}>MANDATORY</Text>
</View>
)}
<Text style={styles.categoryIcon}>{getCategoryIcon(quest.category)}</Text>
<StarRating count={quest.difficultyStars} category={quest.category} />
</View>
<View style={[styles.xpBadge, { borderColor: categoryColor }]}>
<Text style={[styles.xpText, { color: categoryColor }]}>+{quest.xpReward} XP</Text>
</View>
</View>
<Text style={styles.title}>{quest.title}</Text>
<Text style={styles.subtitle}>{quest.subtitle}</Text>
<Text style={styles.manhwaDesc} numberOfLines={2}>{quest.manhwaDescription}</Text>
<View style={styles.footer}>
<Text style={[styles.reward, { color: categoryColor }]}>{rewardText}</Text>
{isPending && (
<View style={styles.actions}>
<TouchableOpacity style={[styles.actionBtn, styles.skipBtn]} onPress={handleSkip}>
<Text style={styles.skipText}>SKIP</Text>
</TouchableOpacity>
<TouchableOpacity style={[styles.actionBtn, styles.completeBtn, { borderColor: categoryColor, backgroundColor: `${categoryColor}18` }]} onPress={handleComplete}>
<Text style={[styles.completeText, { color: categoryColor }]}>COMPLETE</Text>
</TouchableOpacity>
</View>
)}
{isDone && (
<View style={styles.doneTag}>
<Text style={[styles.doneText, { color: categoryColor }]}>✓ RECORDED</Text>
</View>
)}
{isSkipped && (
<View style={styles.skippedTag}>
<Text style={styles.skippedText}>✗ SKIPPED — PENALTY RISK</Text>
</View>
)}
</View>
</Animated.View>
);
}

const styles = StyleSheet.create({
container: {
backgroundColor: SystemTheme.colors.bgPanel,
borderWidth: 1,
borderRadius: SystemTheme.radius.md,
padding: SystemTheme.spacing.md,
marginBottom: SystemTheme.spacing.sm,
overflow: 'hidden',
},
doneContainer: { opacity: 0.75 },
skippedContainer: { opacity: 0.6, backgroundColor: 'rgba(180,0,30,0.06)' },
completionFlash: {
position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
borderRadius: SystemTheme.radius.md,
opacity: 0,
},
header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
mandatoryBadge: {
backgroundColor: 'rgba(255,0,60,0.15)',
borderWidth: 1,
borderColor: SystemTheme.colors.crimsonDim,
borderRadius: 3,
paddingHorizontal: 5,
paddingVertical: 1,
},
mandatoryText: {
color: SystemTheme.colors.crimsonRed,
fontSize: 8,
fontFamily: SystemTheme.fonts.display,
fontWeight: '700',
letterSpacing: 1,
},
categoryIcon: { fontSize: 14 },
xpBadge: {
borderWidth: 1,
borderRadius: 4,
paddingHorizontal: 8,
paddingVertical: 2,
},
xpText: { fontSize: 11, fontFamily: SystemTheme.fonts.display, fontWeight: '700' },
title: {
color: SystemTheme.colors.textPrimary,
fontSize: 17,
fontFamily: SystemTheme.fonts.display,
fontWeight: '700',
letterSpacing: 0.5,
marginBottom: 2,
},
subtitle: {
color: SystemTheme.colors.neonBlue,
fontSize: 11,
fontFamily: SystemTheme.fonts.heading,
fontWeight: '600',
letterSpacing: 1.2,
textTransform: 'uppercase',
marginBottom: 6,
},
manhwaDesc: {
color: SystemTheme.colors.textSecondary,
fontSize: 12,
fontFamily: SystemTheme.fonts.body,
fontStyle: 'italic',
lineHeight: 18,
marginBottom: 12,
},
footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
reward: { fontSize: 12, fontFamily: SystemTheme.fonts.heading, fontWeight: '700', letterSpacing: 0.5 },
actions: { flexDirection: 'row', gap: 8 },
actionBtn: {
paddingHorizontal: 14,
paddingVertical: 6,
borderRadius: 4,
borderWidth: 1,
},
skipBtn: {
borderColor: 'rgba(200,200,200,0.15)',
backgroundColor: 'transparent',
},
completeBtn: {},
skipText: { color: SystemTheme.colors.textSecondary, fontSize: 11, fontFamily: SystemTheme.fonts.display, fontWeight: '600' },
completeText: { fontSize: 11, fontFamily: SystemTheme.fonts.display, fontWeight: '700', letterSpacing: 0.5 },
doneTag: {},
doneText: { fontSize: 12, fontFamily: SystemTheme.fonts.display, fontWeight: '700' },
skippedTag: {},
skippedText: { color: SystemTheme.colors.crimsonRed, fontSize: 11, fontFamily: SystemTheme.fonts.heading, fontWeight: '700' },
});
