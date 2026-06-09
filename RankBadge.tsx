import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { HunterRank, SystemTheme } from './theme';

interface RankBadgeProps {
rank: HunterRank;
size?: 'sm' | 'md' | 'lg';
pulse?: boolean;
}

function getRankColor(rank: HunterRank): string {
const c = SystemTheme.colors;
const map: Record<HunterRank, string> = {
E: c.rankE,
D: c.rankD,
C: c.rankC,
B: c.rankB,
A: c.rankA,
S: c.rankS,
};
return map[rank];
}

function getRankTitle(rank: HunterRank): string {
const titles: Record<HunterRank, string> = {
E: 'Iron Shell',
D: 'Mana Awakened',
C: 'Gate Breacher',
B: 'Dungeon Raider',
A: 'National Level',
S: 'Monarch Class',
};
return titles[rank];
}

function getSizeConfig(size: 'sm' | 'md' | 'lg') {
if (size === 'sm') return { box: 32, font: 14, label: 9 };
if (size === 'lg') return { box: 72, font: 32, label: 11 };
return { box: 52, font: 22, label: 10 };
}

export function RankBadge({ rank, size = 'md', pulse = false }: RankBadgeProps) {
const glowAnim = useRef(new Animated.Value(0.6)).current;
const scaleAnim = useRef(new Animated.Value(1)).current;
const color = getRankColor(rank);
const sizes = getSizeConfig(size);

useEffect(() => {
if (!pulse) return;
const loop = Animated.loop(
Animated.sequence([
Animated.timing(glowAnim, { toValue: 1, duration: 900, useNativeDriver: true }),
Animated.timing(glowAnim, { toValue: 0.4, duration: 900, useNativeDriver: true }),
])
);
loop.start();
return () => loop.stop();
}, [pulse]);

useEffect(() => {
if (rank !== 'S') return;
const loop = Animated.loop(
Animated.sequence([
Animated.timing(scaleAnim, { toValue: 1.08, duration: 700, useNativeDriver: true }),
Animated.timing(scaleAnim, { toValue: 1, duration: 700, useNativeDriver: true }),
])
);
loop.start();
return () => loop.stop();
}, [rank]);

return (
<Animated.View style={[
styles.container,
{ opacity: pulse ? glowAnim : 1, transform: [{ scale: scaleAnim }] }
]}>
<View style={[
styles.badge,
{
width: sizes.box,
height: sizes.box,
borderRadius: sizes.box / 2,
borderColor: color,
backgroundColor: `${color}14`,
},
rank === 'S' && styles.sBadgeGlow,
]}>
<Text style={[styles.rankText, { color, fontSize: sizes.font }]}>
{rank}
</Text>
</View>
<Text style={[styles.rankTitle, { color, fontSize: sizes.label }]}>
{size !== 'sm' ? getRankTitle(rank) : ''}
</Text>
</Animated.View>
);
}

const styles = StyleSheet.create({
container: {
alignItems: 'center',
gap: 4,
},
badge: {
borderWidth: 2,
justifyContent: 'center',
alignItems: 'center',
},
sBadgeGlow: {
shadowColor: SystemTheme.colors.rankS,
shadowOffset: { width: 0, height: 0 },
shadowOpacity: 1,
shadowRadius: 16,
elevation: 16,
},
rankText: {
fontFamily: SystemTheme.fonts.display,
fontWeight: '900',
letterSpacing: 2,
},
rankTitle: {
fontFamily: SystemTheme.fonts.heading,
fontWeight: '700',
letterSpacing: 1.5,
textTransform: 'uppercase',
textAlign: 'center',
},
});
