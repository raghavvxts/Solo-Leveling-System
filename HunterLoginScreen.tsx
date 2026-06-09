import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SystemTheme } from './theme';
import { useHunterStore } from './hunterStore';
import { HUNTER_AVATARS, HunterAvatar } from './hunterAvatars';

function AvatarCard({ avatar, active, onPress }: { avatar: HunterAvatar; active: boolean; onPress: () => void; }) {
return (
<Pressable onPress={onPress} style={[styles.avatarCard, { borderColor: active ? avatar.accent : 'rgba(0,229,255,0.18)' }, active && styles.avatarCardActive]}>
<View style={[styles.avatarGlyph, { borderColor: avatar.accent, backgroundColor: `${avatar.accent}18` }]}>
<Text style={[styles.avatarGlyphText, { color: avatar.accent }]}>{avatar.glyph}</Text>
</View>
<Text style={styles.avatarName} numberOfLines={1}>{avatar.name}</Text>
<Text style={[styles.avatarRank, { color: avatar.accent }]}>Rank {avatar.rank}</Text>
<Text style={styles.avatarRole} numberOfLines={1}>{avatar.role}</Text>
</Pressable>
);
}

export function HunterLoginScreen() {
const [hunterName, setHunterName] = useState('Raghav');
const [selectedAvatarId, setSelectedAvatarId] = useState(HUNTER_AVATARS[0]?.id ?? 'jinwoo');
const initializeHunter = useHunterStore(state => state.initializeHunter);

const selectedAvatar = useMemo(() => HUNTER_AVATARS.find(item => item.id === selectedAvatarId) ?? HUNTER_AVATARS[0], [selectedAvatarId]);

const handleEnterSystem = () => {
initializeHunter(hunterName.trim() || selectedAvatar?.name || 'Hunter', selectedAvatar?.id, selectedAvatar?.name);
};

return (
<View style={styles.screen}>
<View style={styles.frame}>
<Text style={styles.kicker}>AWAKENING CONTRACT</Text>
<Text style={styles.title}>Enter the System</Text>
<Text style={styles.subtitle}>Accept the daily quest window, choose a hunter profile, and begin your rise from the lowest rank.</Text>
<View style={styles.inputBlock}>
<Text style={styles.inputLabel}>Hunter Name</Text>
<TextInput value={hunterName} onChangeText={setHunterName} placeholder="Enter awakened name" placeholderTextColor="rgba(232,244,255,0.35)" style={styles.input} />
</View>
<View style={styles.selectedPanel}>
<Text style={styles.selectedLabel}>Selected Hunter</Text>
<Text style={[styles.selectedName, { color: selectedAvatar?.accent ?? SystemTheme.colors.neonBlue }]}>{selectedAvatar?.name}</Text>
<Text style={styles.selectedQuote}>{selectedAvatar?.quote}</Text>
</View>
<Text style={styles.sectionTitle}>Awakened Profiles</Text>
<FlatList data={HUNTER_AVATARS} keyExtractor={item => item.id} numColumns={2} columnWrapperStyle={styles.gridRow} renderItem={({ item }) => <AvatarCard avatar={item} active={item.id === selectedAvatarId} onPress={() => setSelectedAvatarId(item.id)} />} scrollEnabled={false} />
<Pressable onPress={handleEnterSystem} style={styles.enterButton}>
<Text style={styles.enterButtonText}>ENTER SYSTEM</Text>
</Pressable>
</View>
</View>
);
}

const styles = StyleSheet.create({
screen: {
flex: 1,
backgroundColor: SystemTheme.colors.bgPrimary,
padding: 16,
justifyContent: 'center',
},
frame: {
backgroundColor: SystemTheme.colors.bgPanel,
borderWidth: 1,
borderColor: SystemTheme.colors.bgPanelBorder,
borderRadius: 20,
padding: 18,
shadowColor: SystemTheme.colors.neonBlue,
shadowOpacity: 0.24,
shadowRadius: 20,
elevation: 12,
},
kicker: {
color: SystemTheme.colors.neonBlue,
fontFamily: SystemTheme.fonts.heading,
fontSize: 12,
letterSpacing: 2,
marginBottom: 6,
},
title: {
color: SystemTheme.colors.textPrimary,
fontFamily: SystemTheme.fonts.display,
fontSize: 28,
letterSpacing: 1,
},
subtitle: {
color: SystemTheme.colors.textSecondary,
fontFamily: SystemTheme.fonts.body,
fontSize: 13,
lineHeight: 18,
marginTop: 8,
marginBottom: 16,
},
inputBlock: {
marginBottom: 14,
},
inputLabel: {
color: SystemTheme.colors.textSecondary,
fontFamily: SystemTheme.fonts.heading,
fontSize: 11,
letterSpacing: 1,
marginBottom: 8,
},
input: {
borderWidth: 1,
borderColor: 'rgba(0,229,255,0.18)',
borderRadius: 12,
paddingHorizontal: 14,
paddingVertical: 12,
backgroundColor: 'rgba(0,20,50,0.72)',
color: SystemTheme.colors.textPrimary,
fontFamily: SystemTheme.fonts.heading,
fontSize: 16,
},
selectedPanel: {
borderWidth: 1,
borderColor: 'rgba(0,229,255,0.18)',
borderRadius: 16,
backgroundColor: 'rgba(13,18,34,0.92)',
padding: 14,
marginBottom: 14,
},
selectedLabel: {
color: SystemTheme.colors.textSecondary,
fontFamily: SystemTheme.fonts.heading,
fontSize: 11,
letterSpacing: 1,
marginBottom: 6,
},
selectedName: {
fontFamily: SystemTheme.fonts.display,
fontSize: 18,
letterSpacing: 0.8,
marginBottom: 6,
},
selectedQuote: {
color: SystemTheme.colors.textSecondary,
fontFamily: SystemTheme.fonts.body,
fontSize: 12,
lineHeight: 18,
},
sectionTitle: {
color: SystemTheme.colors.textPrimary,
fontFamily: SystemTheme.fonts.heading,
fontSize: 13,
letterSpacing: 1,
marginBottom: 10,
},
gridRow: {
justifyContent: 'space-between',
marginBottom: 10,
},
avatarCard: {
width: '48%',
borderWidth: 1,
borderRadius: 14,
padding: 12,
backgroundColor: 'rgba(11,17,30,0.95)',
},
avatarCardActive: {
shadowColor: SystemTheme.colors.neonBlue,
shadowOpacity: 0.25,
shadowRadius: 16,
elevation: 10,
},
avatarGlyph: {
height: 58,
borderWidth: 1,
borderRadius: 14,
alignItems: 'center',
justifyContent: 'center',
marginBottom: 10,
},
avatarGlyphText: {
fontFamily: SystemTheme.fonts.display,
fontSize: 18,
letterSpacing: 1,
},
avatarName: {
color: SystemTheme.colors.textPrimary,
fontFamily: SystemTheme.fonts.heading,
fontSize: 13,
letterSpacing: 0.4,
},
avatarRank: {
fontFamily: SystemTheme.fonts.display,
fontSize: 11,
letterSpacing: 1,
marginTop: 3,
},
avatarRole: {
color: SystemTheme.colors.textSecondary,
fontFamily: SystemTheme.fonts.body,
fontSize: 11,
marginTop: 3,
},
enterButton: {
marginTop: 6,
borderRadius: 12,
borderWidth: 1,
borderColor: SystemTheme.colors.neonBlue,
backgroundColor: 'rgba(0,229,255,0.12)',
paddingVertical: 13,
alignItems: 'center',
},
enterButtonText: {
color: SystemTheme.colors.neonBlue,
fontFamily: SystemTheme.fonts.display,
fontSize: 14,
letterSpacing: 1.2,
},
});
