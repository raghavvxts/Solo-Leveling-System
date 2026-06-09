import React, { useMemo, useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { DailyQuestScreen } from './DailyQuestScreenFixed';
import { HunterLoginScreen } from './HunterLoginScreen';
import { HunterStatusWindow } from './HunterStatusWindow';
import { LoreIntroScreen } from './LoreIntroScreen';
import { SystemBackdrop } from './SystemBackdrop';
import { ShadowArmyGrid } from './ShadowArmyGrid';
import { useHunterStore } from './hunterStore';
import { SystemTheme } from './theme';

type MainTab = 'quests' | 'status' | 'shadows';

function MainTabs({ activeTab, onChange }: { activeTab: MainTab; onChange: (tab: MainTab) => void; }) {
const tabs: Array<{ id: MainTab; label: string }> = [
{ id: 'quests', label: 'Daily Quest' },
{ id: 'status', label: 'Status' },
{ id: 'shadows', label: 'Shadows' },
];

return (
<View style={styles.tabsRow}>
{tabs.map(tab => {
const active = tab.id === activeTab;
return (
<Pressable key={tab.id} onPress={() => onChange(tab.id)} style={[styles.tab, active && styles.tabActive]}>
<Text style={[styles.tabText, active && styles.tabTextActive]}>{tab.label}</Text>
</Pressable>
);
})}
</View>
);
}

function MainShell() {
const [activeTab, setActiveTab] = useState<MainTab>('quests');
const profile = useHunterStore(state => state.profile);

const currentScreen = useMemo(() => {
if (activeTab === 'status') return <HunterStatusWindow />;
if (activeTab === 'shadows') return <ShadowArmyGrid />;
return <DailyQuestScreen />;
}, [activeTab]);

return (
<SafeAreaView style={styles.safeArea}>
<SystemBackdrop scene={activeTab === 'status' ? 'status' : activeTab === 'shadows' ? 'shadows' : 'quests'}>
<View style={styles.profileBar}>
<View>
<Text style={styles.profileName}>{profile?.name ?? 'Hunter'}</Text>
<Text style={styles.profileMeta}>{profile ? `Level ${profile.level} • Rank ${profile.hunterRank}` : 'System ready'}</Text>
</View>
<Text style={styles.platformTag}>iOS • Android • Web</Text>
</View>
<MainTabs activeTab={activeTab} onChange={setActiveTab} />
<View style={styles.screenHost}>{currentScreen}</View>
</SystemBackdrop>
</SafeAreaView>
);
}

export default function App() {
const [loreComplete, setLoreComplete] = useState(false);
const systemInitialized = useHunterStore(state => state.systemInitialized);

if (!loreComplete) {
return (
<SystemBackdrop scene="lore">
<LoreIntroScreen onSkipLore={() => setLoreComplete(true)} onContinue={() => setLoreComplete(true)} />
</SystemBackdrop>
);
}

if (!systemInitialized) {
return (
<SystemBackdrop scene="login">
<HunterLoginScreen />
</SystemBackdrop>
);
}

return <MainShell />;
}

const styles = StyleSheet.create({
safeArea: {
flex: 1,
backgroundColor: SystemTheme.colors.bgPrimary,
},
chrome: {
flex: 1,
backgroundColor: SystemTheme.colors.bgPrimary,
padding: 12,
},
profileBar: {
borderWidth: 1,
borderColor: SystemTheme.colors.bgPanelBorder,
backgroundColor: 'rgba(7,16,32,0.9)',
borderRadius: 18,
paddingHorizontal: 16,
paddingVertical: 14,
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'center',
marginBottom: 10,
},
profileName: {
color: SystemTheme.colors.textPrimary,
fontFamily: SystemTheme.fonts.display,
fontSize: 17,
letterSpacing: 0.5,
},
profileMeta: {
color: SystemTheme.colors.textSecondary,
fontFamily: SystemTheme.fonts.heading,
fontSize: 11,
letterSpacing: 0.5,
marginTop: 3,
},
platformTag: {
color: SystemTheme.colors.neonBlue,
fontFamily: SystemTheme.fonts.display,
fontSize: 10,
letterSpacing: 0.9,
},
tabsRow: {
flexDirection: 'row',
gap: 8,
marginBottom: 10,
},
tab: {
flex: 1,
paddingVertical: 11,
borderRadius: 16,
borderWidth: 1,
borderColor: 'rgba(57,189,255,0.16)',
backgroundColor: 'rgba(8,14,26,0.92)',
alignItems: 'center',
},
tabActive: {
borderColor: 'rgba(0,229,255,0.72)',
backgroundColor: 'rgba(0,229,255,0.08)',
},
tabText: {
color: SystemTheme.colors.textSecondary,
fontFamily: SystemTheme.fonts.heading,
fontSize: 12,
letterSpacing: 0.5,
},
tabTextActive: {
color: SystemTheme.colors.neonBlue,
},
screenHost: {
flex: 1,
borderRadius: 18,
overflow: 'hidden',
},
});
