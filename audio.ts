type SoundKey = 'questAlert' | 'levelUp' | 'penaltySiren' | 'rankReveal' | 'shadowExtract' | 'taskComplete' | 'taskSkip';

export type CinematicMediaCue = {
id: string;
title: string;
description: string;
autoplay: true;
loop: boolean;
sourceType: 'original' | 'royalty-free' | 'user-supplied';
}

type SystemAudioProfile = {
label: string;
description: string;
}

const SOUND_PROFILES: Record<SoundKey, SystemAudioProfile> = {
questAlert: { label: '⚡ QUEST ALERT', description: 'sharp high-pitched digital ding' },
levelUp: { label: '🔱 LEVEL UP', description: 'heavy sub-bass reward surge' },
penaltySiren: { label: '🚨 PENALTY ACTIVE', description: 'urgent low digital buzzer' },
rankReveal: { label: '👁 RANK RE-EVALUATION', description: 'cold ceremonial interface pulse' },
shadowExtract: { label: '🌑 SHADOW EXTRACTION', description: 'dark extraction resonance' },
taskComplete: { label: '✅ TASK COMPLETE', description: 'clean attribute confirmation chime' },
taskSkip: { label: '❌ TASK SKIPPED', description: 'deficit warning pulse' },
};

export const SYSTEM_LORE_CINEMATIC: CinematicMediaCue = {
id: 'system_lore_intro',
title: 'System Lore Intro',
description: 'Original royalty-free cinematic bed with cold interface ambience. Use this only with original or licensed media, never copyrighted Solo Leveling footage.',
autoplay: true,
loop: false,
sourceType: 'original',
};

export const SYSTEM_BACKGROUND_LOOP: CinematicMediaCue = {
id: 'system_background_loop',
title: 'System Background Loop',
description: 'Looping atmospheric cue for menus, alerts, and lore screens.',
autoplay: true,
loop: true,
sourceType: 'royalty-free',
};

function emitSystemAudio(key: SoundKey, volume = 1): void {
const profile = SOUND_PROFILES[key];
console.log(`[SYSTEM AUDIO] ${profile.label} | volume=${volume.toFixed(2)} | ${profile.description}`);
}

export async function playQuestAlert(): Promise<void> {
emitSystemAudio('questAlert', 0.9);
}

export async function playLevelUp(): Promise<void> {
emitSystemAudio('levelUp', 1);
}

export async function playPenaltySiren(): Promise<void> {
emitSystemAudio('penaltySiren', 0.85);
}

export async function playRankReveal(): Promise<void> {
emitSystemAudio('rankReveal', 1);
}

export async function playShadowExtract(): Promise<void> {
emitSystemAudio('shadowExtract', 0.9);
}

export async function playTaskComplete(): Promise<void> {
emitSystemAudio('taskComplete', 0.7);
}

export async function playTaskSkip(): Promise<void> {
emitSystemAudio('taskSkip', 0.75);
}

export async function preloadAllSounds(): Promise<void> {
return Promise.resolve();
}

export async function unloadAllSounds(): Promise<void> {
return Promise.resolve();
}

export async function playCinematicIntro(): Promise<void> {
console.log(`[SYSTEM MEDIA] AUTOPLAY ${SYSTEM_LORE_CINEMATIC.title} | ${SYSTEM_LORE_CINEMATIC.description}`);
}

export async function playBackgroundLoop(): Promise<void> {
console.log(`[SYSTEM MEDIA] AUTOPLAY ${SYSTEM_BACKGROUND_LOOP.title} | ${SYSTEM_BACKGROUND_LOOP.description}`);
}

export async function stopCinematicIntro(): Promise<void> {
console.log('[SYSTEM MEDIA] Cinematic intro skipped or stopped');
}
