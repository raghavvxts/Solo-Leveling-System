import React, { useMemo, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SystemTheme } from './theme';
import { useHunterStore } from './hunterStore';

type GridEntry = {
id: string;
title: string;
subtitle: string;
lore: string;
bonusLabel: string;
bonusValue: string;
portrait: string;
unlocked: boolean;
accent: string;
};

const LOCKED_ENTRY: GridEntry = {
id: 'locked',
title: '???',
subtitle: 'System Seal',
lore: 'An unexplored record remains sealed behind the System framework.',
bonusLabel: 'Passive Bonus',
bonusValue: '+0%',
portrait: '?',
unlocked: false,
accent: SystemTheme.colors.crimsonRed,
};

const STATIC_TITLES: GridEntry[] = [
{
id: 'title_wolf_slayer',
title: 'Title Unlocked: Wolf Slayer',
subtitle: 'Hunter Title',
lore: 'The System recognizes the hunter who survives the hunt and returns with the mark of dominance intact. The title sharpens the body and hardens the will.',
bonusLabel: 'Daily Attribute Accumulation',
bonusValue: '+5%',
portrait: '🐺',
unlocked: true,
accent: '#4CFF7A',
},
{
id: 'shadow_igris',
title: 'Shadow Extracted: Igris',
subtitle: 'Elite Commander',
lore: 'A knight who kneels only to absolute strength. The shadow stands as a reminder that loyalty can be forged from defeat.',
bonusLabel: 'Strength Gain',
bonusValue: '+25%',
portrait: '🔴',
unlocked: true,
accent: '#FF003C',
},
{
id: 'shadow_iron',
title: 'Shadow Extracted: Iron',
subtitle: 'Eternal Knight',
lore: 'The weight of discipline becomes an armor. Every repeated effort teaches the body to obey before doubt can speak.',
bonusLabel: 'Agility Gain',
bonusValue: '+50%',
portrait: '⚔️',
unlocked: true,
accent: SystemTheme.colors.neonBlue,
},
{
id: 'shadow_beru',
title: 'Shadow Extracted: Beru',
subtitle: 'Ant King General',
lore: 'A force so severe that the System itself must stand straighter. The shadow amplifies all gains and the room becomes colder around it.',
bonusLabel: 'All Stat Gain',
bonusValue: '+40%',
portrait: '👑',
unlocked: false,
accent: '#FFD700',
},
];

function buildGrid(profileShadowIds: string[], defeatedBossIds: string[]): GridEntry[] {
const unlockedBase = STATIC_TITLES.map(entry => {
if (entry.id === 'shadow_beru') {
return { ...entry, unlocked: profileShadowIds.includes('shadow_beru') || defeatedBossIds.includes('boss_beru') };
}
if (entry.id === 'shadow_iron') {
return { ...entry, unlocked: profileShadowIds.includes('shadow_iron') || defeatedBossIds.includes('boss_iron_knight') };
}
if (entry.id === 'shadow_igris') {
return { ...entry, unlocked: profileShadowIds.includes('shadow_igris') || defeatedBossIds.includes('boss_castle_of_steel') };
}
return entry;
});
const lockedSlots = Array.from({ length: 8 - unlockedBase.length }, (_, index) => ({
...LOCKED_ENTRY,
id: `locked_${index}`,
}));
return [...unlockedBase, ...lockedSlots];
}

export function ShadowArmyGrid() {
const profile = useHunterStore(state => state.profile);
const bossChallenges = useHunterStore(state => state.bossChallenges);
const [selected, setSelected] = useState<GridEntry | null>(null);

const gridEntries = useMemo(() => {
const shadowIds = profile?.shadowArmy.map(item => item.id) ?? [];
const defeatedBossIds = bossChallenges.filter(item => item.isDefeated).map(item => item.id);
return buildGrid(shadowIds, defeatedBossIds);
}, [bossChallenges, profile]);

return (
<View style={styles.screen}>
<View style={styles.headerPlate}>
<Text style={styles.headerTitle}>Achievements & Shadow Army</Text>
<Text style={styles.headerSubtitle}>System artifact grid. Press any unlocked record to inspect the alert window.</Text>
</View>
<ScrollView contentContainerStyle={styles.grid} showsVerticalScrollIndicator={false}>
{gridEntries.map(entry => {
const isLocked = !entry.unlocked;
return (
<Pressable key={entry.id} onPress={() => entry.unlocked && setSelected(entry)} style={[styles.card, isLocked ? styles.lockedCard : styles.unlockedCard, { borderColor: isLocked ? SystemTheme.colors.crimsonRed : entry.accent }]}>
<View style={[styles.cardInnerGlow, { borderColor: isLocked ? 'rgba(255,0,60,0.25)' : `${entry.accent}55` }]} />
<View style={[styles.portrait, { borderColor: isLocked ? 'rgba(255,0,60,0.35)' : entry.accent }]}>
<Text style={[styles.portraitText, { color: isLocked ? SystemTheme.colors.crimsonRed : entry.accent }]}>{isLocked ? '?' : entry.portrait}</Text>
</View>
<Text style={styles.cardTitle} numberOfLines={2}>{isLocked ? 'LOCKED' : entry.title}</Text>
<Text style={styles.cardSubtitle} numberOfLines={2}>{isLocked ? 'Unknown Artifact' : entry.subtitle}</Text>
</Pressable>
);
})}
</ScrollView>
<Modal visible={selected !== null} transparent animationType="fade" onRequestClose={() => setSelected(null)}>
<View style={styles.modalBackdrop}>
<View style={styles.modalWindow}>
<View style={styles.modalPortraitWrap}>
<Text style={styles.modalPortrait}>{selected?.portrait}</Text>
</View>
<View style={styles.modalTitlePlate}>
<Text style={styles.modalTitle}>{selected?.title}</Text>
</View>
<Text style={styles.modalLore}>{selected?.lore}</Text>
<View style={styles.modalBonusRow}>
<Text style={styles.modalBonusLabel}>{selected?.bonusLabel}</Text>
<Text style={styles.modalBonusValue}>{selected?.bonusValue}</Text>
</View>
<Pressable onPress={() => setSelected(null)} style={styles.modalButton}>
<Text style={styles.modalButtonText}>CLOSE SYSTEM ALERT</Text>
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
headerPlate: {
borderWidth: 1,
borderColor: SystemTheme.colors.neonBlue,
backgroundColor: SystemTheme.colors.bgPanel,
borderRadius: 16,
padding: 16,
marginBottom: 14,
shadowColor: SystemTheme.colors.neonBlue,
shadowOpacity: 0.28,
shadowRadius: 18,
elevation: 10,
},
headerTitle: {
color: SystemTheme.colors.textPrimary,
fontFamily: SystemTheme.fonts.display,
fontSize: 22,
letterSpacing: 1,
},
headerSubtitle: {
marginTop: 6,
color: SystemTheme.colors.textSecondary,
fontFamily: SystemTheme.fonts.body,
fontSize: 12,
lineHeight: 18,
},
grid: {
flexDirection: 'row',
flexWrap: 'wrap',
justifyContent: 'space-between',
paddingBottom: 28,
},
card: {
width: '31%',
aspectRatio: 0.88,
borderWidth: 1,
borderRadius: 14,
backgroundColor: 'rgba(11,17,30,0.94)',
padding: 10,
marginBottom: 12,
overflow: 'hidden',
},
lockedCard: {
backgroundColor: 'rgba(32,7,14,0.96)',
},
unlockedCard: {
backgroundColor: 'rgba(13,18,34,0.94)',
},
cardInnerGlow: {
position: 'absolute',
top: 0,
left: 0,
right: 0,
bottom: 0,
borderRadius: 14,
borderWidth: 1,
},
portrait: {
flex: 1,
borderRadius: 12,
borderWidth: 1,
alignItems: 'center',
justifyContent: 'center',
backgroundColor: 'rgba(0,0,0,0.18)',
marginBottom: 8,
},
portraitText: {
fontFamily: SystemTheme.fonts.display,
fontSize: 26,
letterSpacing: 1,
},
cardTitle: {
color: SystemTheme.colors.textPrimary,
fontFamily: SystemTheme.fonts.heading,
fontSize: 11,
letterSpacing: 0.4,
textAlign: 'center',
lineHeight: 14,
},
cardSubtitle: {
color: SystemTheme.colors.textSecondary,
fontFamily: SystemTheme.fonts.body,
fontSize: 9,
textAlign: 'center',
marginTop: 3,
lineHeight: 12,
},
modalBackdrop: {
flex: 1,
backgroundColor: 'rgba(0,0,0,0.88)',
justifyContent: 'center',
alignItems: 'center',
padding: 18,
},
modalWindow: {
width: '100%',
backgroundColor: 'rgba(13,18,34,0.98)',
borderWidth: 1,
borderColor: SystemTheme.colors.neonBlue,
borderRadius: 18,
padding: 18,
shadowColor: SystemTheme.colors.neonBlue,
shadowOpacity: 0.32,
shadowRadius: 24,
elevation: 20,
},
modalPortraitWrap: {
height: 170,
borderRadius: 16,
borderWidth: 1,
borderColor: 'rgba(0,229,255,0.22)',
backgroundColor: 'rgba(0,20,50,0.7)',
alignItems: 'center',
justifyContent: 'center',
marginBottom: 14,
},
modalPortrait: {
fontSize: 56,
},
modalTitlePlate: {
borderWidth: 1,
borderColor: SystemTheme.colors.neonBlue,
borderRadius: 12,
paddingVertical: 10,
paddingHorizontal: 12,
backgroundColor: 'rgba(0,229,255,0.08)',
marginBottom: 14,
},
modalTitle: {
color: SystemTheme.colors.textPrimary,
fontFamily: SystemTheme.fonts.display,
fontSize: 18,
letterSpacing: 0.9,
textAlign: 'center',
},
modalLore: {
color: SystemTheme.colors.textSecondary,
fontFamily: SystemTheme.fonts.body,
fontSize: 13,
lineHeight: 19,
textAlign: 'left',
marginBottom: 14,
},
modalBonusRow: {
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'center',
paddingVertical: 10,
borderTopWidth: 1,
borderBottomWidth: 1,
borderColor: 'rgba(255,255,255,0.08)',
marginBottom: 16,
},
modalBonusLabel: {
color: SystemTheme.colors.textPrimary,
fontFamily: SystemTheme.fonts.heading,
fontSize: 13,
letterSpacing: 0.6,
},
modalBonusValue: {
color: '#4CFF7A',
fontFamily: SystemTheme.fonts.display,
fontSize: 18,
letterSpacing: 1,
},
modalButton: {
borderWidth: 1,
borderColor: SystemTheme.colors.crimsonRed,
borderRadius: 10,
paddingVertical: 11,
alignItems: 'center',
backgroundColor: 'rgba(255,0,60,0.08)',
},
modalButtonText: {
color: SystemTheme.colors.crimsonRed,
fontFamily: SystemTheme.fonts.display,
fontSize: 12,
letterSpacing: 1.2,
},
});