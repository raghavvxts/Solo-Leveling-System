import React, { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { playBackgroundLoop, playCinematicIntro, stopCinematicIntro } from './audio';
import { SystemTheme } from './theme';

type LoreIntroScreenProps = {
onSkipLore: () => void;
onContinue: () => void;
}

export function LoreIntroScreen({ onSkipLore, onContinue }: LoreIntroScreenProps) {
useEffect(() => {
playCinematicIntro();
playBackgroundLoop();
}, []);

const handleSkipLore = async () => {
await stopCinematicIntro();
onSkipLore();
onContinue();
};

return (
<View style={styles.screen}>
<View style={styles.panel}>
<Text style={styles.kicker}>DOUBLE DUNGEON RECORD</Text>
<Text style={styles.title}>The System Has Chosen You</Text>
<Text style={styles.body}>You survived the hidden trial and returned with a window only you can see. Complete the daily quests, endure the penalties, and force your body upward through every rank gate.</Text>
<View style={styles.videoFrame}>
<Text style={styles.videoLabel}>AWAKENING MEMORY</Text>
<Text style={styles.videoSubtext}>Cold ruins, blue glyphs, and a silent command to become stronger.</Text>
</View>
<Pressable onPress={handleSkipLore} style={styles.skipButton}>
<Text style={styles.skipText}>ENTER THE SYSTEM</Text>
</Pressable>
</View>
</View>
);
}

const styles = StyleSheet.create({
screen: {
flex: 1,
backgroundColor: SystemTheme.colors.bgPrimary,
justifyContent: 'center',
padding: 16,
},
panel: {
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
body: {
color: SystemTheme.colors.textSecondary,
fontFamily: SystemTheme.fonts.body,
fontSize: 13,
lineHeight: 19,
marginTop: 10,
marginBottom: 16,
},
videoFrame: {
height: 220,
borderRadius: 18,
borderWidth: 1,
borderColor: 'rgba(0,229,255,0.18)',
backgroundColor: 'rgba(5,10,22,0.84)',
alignItems: 'center',
justifyContent: 'center',
padding: 16,
marginBottom: 16,
},
videoLabel: {
color: SystemTheme.colors.textPrimary,
fontFamily: SystemTheme.fonts.display,
fontSize: 18,
letterSpacing: 1,
marginBottom: 8,
textAlign: 'center',
},
videoSubtext: {
color: SystemTheme.colors.textSecondary,
fontFamily: SystemTheme.fonts.body,
fontSize: 12,
lineHeight: 18,
textAlign: 'center',
},
skipButton: {
borderRadius: 12,
borderWidth: 1,
borderColor: SystemTheme.colors.crimsonRed,
backgroundColor: 'rgba(255,0,60,0.08)',
paddingVertical: 13,
alignItems: 'center',
},
skipText: {
color: SystemTheme.colors.crimsonRed,
fontFamily: SystemTheme.fonts.display,
fontSize: 14,
letterSpacing: 1.2,
},
});
