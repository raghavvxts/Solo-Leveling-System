import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { playLevelUp } from './audio';
import { SystemTheme, HunterRank } from './theme';
import { useHunterStore } from './hunterStore';

type TabKey = 'Current Stats' | 'Potential' | 'Historical Log';

type FloatingGain = {
id: string;
stat: string;
value: string;
x: number;
y: number;
};

const TABS: TabKey[] = ['Current Stats', 'Potential', 'Historical Log'];

const RANK_MATrices: Array<{ rank: HunterRank; min: number }> = [
{ rank: 'S', min: 35 },
{ rank: 'A', min: 30 },
{ rank: 'B', min: 25 },
{ rank: 'C', min: 20 },
{ rank: 'D', min: 15 },
{ rank: 'E', min: 0 },
];

const STAT_KEYS = ['strength', 'agility', 'intelligence', 'perception', 'vitality'] as const;

function getRankFromAverage(value: number): HunterRank {
for (const item of RANK_MATrices) {
if (value >= item.min) return item.rank;
}
return 'E';
}

function getRankColor(rank: HunterRank): string {
const colors = SystemTheme.colors;
const map: Record<HunterRank, string> = {
E: colors.rankE,
D: colors.rankD,
C: colors.rankC,
B: colors.rankB,
A: colors.rankA,
S: colors.rankS,
};
return map[rank];
}

function ProgressBar({ label, value, max, gain }: { label: string; value: number; max: number; gain?: number; }) {
const pct = Math.min(100, Math.max(0, (value / max) * 100));
return (
<View style={styles.statCard}>
<View style={styles.statHeader}>
<Text style={styles.statLabel}>{label}</Text>
<Text style={styles.statValue}>{value}</Text>
</View>
<View style={styles.barTrack}>
<View style={[styles.barFill, { width: `${pct}%` }]} />
</View>
<View style={styles.gainRow}>
{gain !== undefined ? <Text style={styles.gainText}>+{gain}</Text> : <Text style={styles.gainGhost}> </Text>}
</View>
</View>
);
}

export function HunterStatusWindow() {
const profile = useHunterStore(state => state.profile);
const notifications = useHunterStore(state => state.notifications);
const [activeTab, setActiveTab] = useState<TabKey>('Current Stats');
const [rankModalVisible, setRankModalVisible] = useState(false);
const [rankSnapshot, setRankSnapshot] = useState<{ from: HunterRank; to: HunterRank } | null>(null);
const [floatingGains, setFloatingGains] = useState<FloatingGain[]>([]);
const previousStatsRef = useRef<Record<string, number> | null>(null);
const previousRankRef = useRef<HunterRank | null>(null);

const stats = useMemo(() => {
return {
strength: profile?.strength ?? 0,
agility: profile?.agility ?? 0,
intelligence: profile?.intelligence ?? 0,
perception: profile?.perception ?? 0,
vitality: profile?.vitality ?? 0,
};
}, [profile]);

const averageStat = useMemo(() => {
const values = STAT_KEYS.map(key => stats[key]);
return values.reduce((sum, value) => sum + value, 0) / values.length;
}, [stats]);

const computedRank = useMemo(() => getRankFromAverage(averageStat), [averageStat]);
const displayName = profile?.name ?? 'Unnamed Hunter';
const displayLevel = profile?.level ?? 1;
const currentRank = profile?.hunterRank ?? 'E';
const rankBadgeText = `Rank ${currentRank}`;

useEffect(() => {
if (!profile) return;
const previousStats = previousStatsRef.current;
if (previousStats) {
const nextGains: FloatingGain[] = [];
STAT_KEYS.forEach(key => {
const current = stats[key];
const prior = previousStats[key] ?? current;
if (current > prior) {
nextGains.push({
id: `${key}_${Date.now()}_${Math.random().toString(36).slice(2)}`,
stat: key,
value: `+${current - prior}`,
x: 24 + Math.random() * 120,
y: 24 + Math.random() * 120,
});
}
});
if (nextGains.length > 0) {
setFloatingGains(nextGains);
const clearTimer = setTimeout(() => setFloatingGains([]), 1100);
return () => clearTimeout(clearTimer);
}
}
previousStatsRef.current = stats;
}, [profile, stats]);

useEffect(() => {
if (!profile) return;
const previousRank = previousRankRef.current;
if (previousRank === null) {
previousRankRef.current = computedRank;
return;
}
if (computedRank !== previousRank && RANK_MATrices.find(item => item.rank === computedRank) && RANK_MATrices.find(item => item.rank === previousRank)) {
setRankSnapshot({ from: previousRank, to: computedRank });
setRankModalVisible(true);
playLevelUp();
}
previousRankRef.current = computedRank;
}, [computedRank, profile]);

const historicalItems = notifications.slice(0, 6);

return (
<View style={styles.screen}>
<View style={styles.profileBlock}>
<View style={styles.profileTopRow}>
<View style={styles.profileTextBlock}>
<Text style={styles.profileName}>{displayName}</Text>
<Text style={styles.profileLevel}>LEVEL {displayLevel}</Text>
</View>
<View style={[styles.rankBadge, { borderColor: getRankColor(currentRank) }]}>
<Text style={[styles.rankBadgeText, { color: getRankColor(currentRank) }]}>{rankBadgeText}</Text>
</View>
</View>
<Text style={styles.profileSubline}>Average Stat {averageStat.toFixed(1)} | Re-evaluation {computedRank}</Text>
</View>
<View style={styles.tabRow}>
{TABS.map(tab => {
const active = activeTab === tab;
return (
<Pressable key={tab} onPress={() => setActiveTab(tab)} style={[styles.tab, active && styles.tabActive]}>
<Text style={[styles.tabText, active && styles.tabTextActive]}>{tab}</Text>
</Pressable>
);
})}
</View>
<ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
{activeTab === 'Current Stats' && (
<View style={styles.statsGrid}>
<ProgressBar label="Strength" value={stats.strength} max={100} gain={profile?.strength && previousStatsRef.current ? Math.max(0, stats.strength - (previousStatsRef.current.strength ?? stats.strength)) : undefined} />
<ProgressBar label="Agility" value={stats.agility} max={100} gain={profile?.agility && previousStatsRef.current ? Math.max(0, stats.agility - (previousStatsRef.current.agility ?? stats.agility)) : undefined} />
<ProgressBar label="Intelligence" value={stats.intelligence} max={100} gain={profile?.intelligence && previousStatsRef.current ? Math.max(0, stats.intelligence - (previousStatsRef.current.intelligence ?? stats.intelligence)) : undefined} />
<ProgressBar label="Perception" value={stats.perception} max={100} gain={profile?.perception && previousStatsRef.current ? Math.max(0, stats.perception - (previousStatsRef.current.perception ?? stats.perception)) : undefined} />
<ProgressBar label="Vitality" value={stats.vitality} max={100} gain={profile?.vitality && previousStatsRef.current ? Math.max(0, stats.vitality - (previousStatsRef.current.vitality ?? stats.vitality)) : undefined} />
</View>
)}
{activeTab === 'Potential' && (
<View style={styles.panelCard}>
<Text style={styles.panelTitle}>Rank Threshold Matrix</Text>
{RANK_MATrices.map(item => (
<View key={item.rank} style={styles.matrixRow}>
<Text style={[styles.matrixRank, { color: getRankColor(item.rank) }]}>{item.rank}</Text>
<Text style={styles.matrixRange}>Average {item.min}+</Text>
</View>
))}
<Text style={styles.panelBody}>The System recalculates your standing from the sum of all five core attributes. Cross the next threshold and the rank window opens again.</Text>
</View>
)}
{activeTab === 'Historical Log' && (
<View style={styles.panelCard}>
<Text style={styles.panelTitle}>Recent System Records</Text>
{historicalItems.length === 0 ? <Text style={styles.emptyText}>No logs recorded.</Text> : historicalItems.map(item => (
<View key={item.id} style={styles.logRow}>
<Text style={styles.logType}>{item.type.toUpperCase()}</Text>
<Text style={styles.logMessage}>{item.message}</Text>
</View>
))}
</View>
)}
<View style={styles.spacer} />
</ScrollView>
{floatingGains.map(gain => (
<Animated.Text key={gain.id} style={[styles.floatGain, { left: gain.x, top: gain.y }]}>
{gain.value}
</Animated.Text>
))}
<Modal visible={rankModalVisible} transparent animationType="fade" onRequestClose={() => setRankModalVisible(false)}>
<View style={styles.modalBackdrop}>
<View style={styles.modalCard}>
<Text style={styles.modalWarning}>WARNING: RANK RE-EVALUATION COMPLETE. YOUR LIMIT HAS RISEN.</Text>
<Text style={styles.modalDetail}>{rankSnapshot ? `${rankSnapshot.from} Rank -> ${rankSnapshot.to} Rank` : ''}</Text>
<Pressable onPress={() => setRankModalVisible(false)} style={styles.modalButton}>
<Text style={styles.modalButtonText}>ACKNOWLEDGE</Text>
</Pressable>
</View>
</View>
</Modal>
</View>
);
}

const styles = StyleSheet.create({
screen: {
flex: 1,
backgroundColor: SystemTheme.colors.bgPrimary,
padding: 16,
},
profileBlock: {
backgroundColor: SystemTheme.colors.bgPanel,
borderWidth: 1,
borderColor: SystemTheme.colors.bgPanelBorder,
borderRadius: 18,
padding: 18,
shadowColor: SystemTheme.colors.neonBlue,
shadowOpacity: 0.25,
shadowRadius: 18,
elevation: 10,
marginBottom: 14,
},
profileTopRow: {
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'flex-start',
gap: 12,
},
profileTextBlock: {
flex: 1,
},
profileName: {
color: SystemTheme.colors.textPrimary,
fontFamily: SystemTheme.fonts.display,
fontSize: 26,
letterSpacing: 1,
},
profileLevel: {
color: SystemTheme.colors.neonBlue,
fontFamily: SystemTheme.fonts.heading,
fontSize: 17,
letterSpacing: 1.6,
marginTop: 4,
},
rankBadge: {
borderWidth: 1,
borderRadius: 12,
paddingHorizontal: 14,
paddingVertical: 10,
backgroundColor: 'rgba(0,229,255,0.08)',
},
rankBadgeText: {
fontFamily: SystemTheme.fonts.display,
fontSize: 16,
letterSpacing: 1.2,
},
profileSubline: {
marginTop: 12,
color: SystemTheme.colors.textSecondary,
fontFamily: SystemTheme.fonts.body,
fontSize: 13,
},
tabRow: {
flexDirection: 'row',
gap: 10,
marginBottom: 14,
},
tab: {
flex: 1,
paddingVertical: 11,
borderRadius: 11,
backgroundColor: 'rgba(17,24,39,0.92)',
borderWidth: 1,
borderColor: 'rgba(0,229,255,0.16)',
alignItems: 'center',
},
tabActive: {
borderColor: SystemTheme.colors.neonBlue,
backgroundColor: 'rgba(0,229,255,0.12)',
},
tabText: {
color: SystemTheme.colors.textSecondary,
fontFamily: SystemTheme.fonts.heading,
fontSize: 13,
letterSpacing: 1,
},
tabTextActive: {
color: SystemTheme.colors.neonBlue,
},
content: {
paddingBottom: 40,
},
statsGrid: {
flexDirection: 'row',
flexWrap: 'wrap',
justifyContent: 'space-between',
gap: 12,
},
statCard: {
width: '48%',
backgroundColor: 'rgba(13,18,34,0.94)',
borderRadius: 16,
borderWidth: 1,
borderColor: 'rgba(0,229,255,0.18)',
padding: 14,
},
statHeader: {
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'center',
marginBottom: 10,
},
statLabel: {
color: SystemTheme.colors.textPrimary,
fontFamily: SystemTheme.fonts.heading,
fontSize: 14,
letterSpacing: 0.8,
},
statValue: {
color: SystemTheme.colors.neonBlue,
fontFamily: SystemTheme.fonts.display,
fontSize: 16,
},
barTrack: {
height: 10,
backgroundColor: 'rgba(255,255,255,0.05)',
borderRadius: 999,
overflow: 'hidden',
},
barFill: {
height: '100%',
backgroundColor: SystemTheme.colors.neonBlue,
shadowColor: SystemTheme.colors.neonBlue,
shadowOpacity: 0.4,
shadowRadius: 10,
elevation: 6,
},
gainRow: {
height: 18,
justifyContent: 'center',
marginTop: 8,
},
gainText: {
color: '#4CFF7A',
fontFamily: SystemTheme.fonts.display,
fontSize: 14,
textShadowColor: '#4CFF7A',
textShadowRadius: 10,
},
gainGhost: {
color: 'transparent',
fontSize: 14,
},
panelCard: {
backgroundColor: 'rgba(13,18,34,0.94)',
borderRadius: 16,
borderWidth: 1,
borderColor: 'rgba(0,229,255,0.18)',
padding: 16,
},
panelTitle: {
color: SystemTheme.colors.textPrimary,
fontFamily: SystemTheme.fonts.display,
fontSize: 18,
marginBottom: 12,
letterSpacing: 0.8,
},
panelBody: {
color: SystemTheme.colors.textSecondary,
fontFamily: SystemTheme.fonts.body,
fontSize: 13,
lineHeight: 19,
marginTop: 12,
},
matrixRow: {
flexDirection: 'row',
justifyContent: 'space-between',
paddingVertical: 8,
borderBottomWidth: 1,
borderBottomColor: 'rgba(255,255,255,0.05)',
},
matrixRank: {
fontFamily: SystemTheme.fonts.display,
fontSize: 16,
},
matrixRange: {
color: SystemTheme.colors.textSecondary,
fontFamily: SystemTheme.fonts.heading,
fontSize: 13,
},
logRow: {
paddingVertical: 10,
borderBottomWidth: 1,
borderBottomColor: 'rgba(255,255,255,0.05)',
},
logType: {
color: SystemTheme.colors.neonBlue,
fontFamily: SystemTheme.fonts.heading,
fontSize: 12,
letterSpacing: 0.8,
marginBottom: 4,
},
logMessage: {
color: SystemTheme.colors.textPrimary,
fontFamily: SystemTheme.fonts.body,
fontSize: 13,
lineHeight: 18,
},
emptyText: {
color: SystemTheme.colors.textSecondary,
fontFamily: SystemTheme.fonts.body,
fontSize: 13,
},
spacer: {
height: 12,
},
floatGain: {
position: 'absolute',
color: '#4CFF7A',
fontFamily: SystemTheme.fonts.display,
fontSize: 18,
textShadowColor: '#4CFF7A',
textShadowRadius: 12,
},
modalBackdrop: {
flex: 1,
backgroundColor: 'rgba(0,0,0,0.86)',
alignItems: 'center',
justifyContent: 'center',
padding: 20,
},
modalCard: {
width: '100%',
backgroundColor: 'rgba(13,18,34,0.98)',
borderWidth: 1,
borderColor: SystemTheme.colors.crimsonRed,
borderRadius: 18,
padding: 20,
shadowColor: SystemTheme.colors.crimsonRed,
shadowOpacity: 0.5,
shadowRadius: 20,
elevation: 20,
},
modalWarning: {
color: SystemTheme.colors.crimsonRed,
fontFamily: SystemTheme.fonts.display,
fontSize: 18,
letterSpacing: 0.8,
lineHeight: 26,
textAlign: 'center',
},
modalDetail: {
color: SystemTheme.colors.textSecondary,
fontFamily: SystemTheme.fonts.heading,
fontSize: 14,
textAlign: 'center',
marginTop: 12,
},
modalButton: {
marginTop: 18,
alignSelf: 'center',
paddingHorizontal: 18,
paddingVertical: 11,
borderRadius: 10,
borderWidth: 1,
borderColor: SystemTheme.colors.neonBlue,
backgroundColor: 'rgba(0,229,255,0.1)',
},
modalButtonText: {
color: SystemTheme.colors.neonBlue,
fontFamily: SystemTheme.fonts.display,
fontSize: 13,
letterSpacing: 1.2,
},
});
