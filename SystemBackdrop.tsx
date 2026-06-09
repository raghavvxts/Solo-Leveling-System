import React from 'react';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import { SystemTheme } from './theme';
import { SYSTEM_VISUAL_ASSETS, VisualScene } from './visualAssets';

type SystemBackdropProps = {
scene: VisualScene;
children: React.ReactNode;
};

export function SystemBackdrop({ scene, children }: SystemBackdropProps) {
const asset = SYSTEM_VISUAL_ASSETS[scene];

return (
<View style={styles.root}>
<ImageBackground source={require('./peakpx.jpg')} resizeMode="cover" style={styles.backgroundImage} imageStyle={styles.backgroundImageStyle}>
<View style={styles.overlay} />
<View style={[styles.glow, { backgroundColor: `${asset.accent}12` }]} />
<View style={[styles.topOrb, { borderColor: asset.accent }]} />
<View style={[styles.sideBeamLeft, { backgroundColor: `${asset.accent}14` }]} />
<View style={[styles.sideBeamRight, { backgroundColor: `${asset.accent}14` }]} />
<View style={styles.headerStrip}>
<View style={[styles.glyphWrap, { borderColor: asset.accent }]}>
<Text style={[styles.glyph, { color: asset.accent }]}>{asset.glyph}</Text>
</View>
<View style={styles.headerTextWrap}>
<Text style={styles.headerTitle}>{asset.title}</Text>
<Text style={styles.headerSubtitle}>{asset.subtitle}</Text>
</View>
</View>
<View style={styles.frame}>{children}</View>
</ImageBackground>
</View>
);
}

const styles = StyleSheet.create({
root: {
flex: 1,
paddingHorizontal: 10,
paddingTop: 8,
paddingBottom: 0,
overflow: 'hidden',
},
backgroundImage: {
flex: 1,
},
backgroundImageStyle: {
opacity: 1,
},
overlay: {
...StyleSheet.absoluteFillObject,
backgroundColor: 'rgba(1,4,12,0.84)',
},
glow: {
position: 'absolute',
left: -80,
right: -80,
top: -120,
height: 260,
borderRadius: 200,
opacity: 0.5,
},
topOrb: {
position: 'absolute',
right: -28,
top: 70,
width: 120,
height: 120,
borderRadius: 999,
borderWidth: 1,
opacity: 0.08,
},
sideBeamLeft: {
position: 'absolute',
left: 10,
top: 130,
width: 2,
bottom: 110,
opacity: 0.12,
},
sideBeamRight: {
position: 'absolute',
right: 10,
top: 160,
width: 2,
bottom: 80,
opacity: 0.1,
},
headerStrip: {
flexDirection: 'row',
alignItems: 'center',
paddingHorizontal: 8,
paddingVertical: 8,
marginBottom: 8,
},
glyphWrap: {
width: 34,
height: 34,
borderRadius: 12,
borderWidth: 1,
alignItems: 'center',
justifyContent: 'center',
backgroundColor: 'rgba(0,0,0,0.3)',
marginRight: 12,
},
glyph: {
fontFamily: SystemTheme.fonts.display,
fontSize: 16,
letterSpacing: 0.8,
},
headerTextWrap: {
flex: 1,
},
headerTitle: {
color: SystemTheme.colors.textPrimary,
fontFamily: SystemTheme.fonts.display,
fontSize: 12,
letterSpacing: 0.8,
},
headerSubtitle: {
color: SystemTheme.colors.textSecondary,
fontFamily: SystemTheme.fonts.body,
fontSize: 10,
marginTop: 1,
},
frame: {
flex: 1,
borderRadius: 18,
overflow: 'hidden',
},
});
