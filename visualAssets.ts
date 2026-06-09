import { SystemTheme } from './theme';

export type VisualScene = 'lore' | 'login' | 'quests' | 'status' | 'shadows';

export type VisualAssetSlot = {
scene: VisualScene;
title: string;
subtitle: string;
accent: string;
glyph: string;
description: string;
source: 'original' | 'royalty-free' | 'licensed-cdn';
};

export const SYSTEM_VISUAL_ASSETS: Record<VisualScene, VisualAssetSlot> = {
lore: {
scene: 'lore',
title: 'Double Dungeon Record',
subtitle: 'Awakening Sequence',
accent: SystemTheme.colors.neonBlue,
glyph: '◈',
description: 'Original awakening frame with buried ruin haze and system fragments.',
source: 'original',
},
login: {
scene: 'login',
title: 'Hunter Awakening',
subtitle: 'System Contract Interface',
accent: '#60A5FA',
glyph: 'H',
description: 'Original hunter contract frame with rank pulse and shadow haze.',
source: 'original',
},
quests: {
scene: 'quests',
title: 'Daily Quest Window',
subtitle: 'Penalty Avoidance Protocol',
accent: '#22D3EE',
glyph: 'Q',
description: 'Original quest frame with hard-edged system lines and shadow depth.',
source: 'original',
},
status: {
scene: 'status',
title: 'Status Window',
subtitle: 'Attribute Re-evaluation',
accent: '#A78BFA',
glyph: 'S',
description: 'Original status frame with rank telemetry and monarch pulse rings.',
source: 'original',
},
shadows: {
scene: 'shadows',
title: 'Shadow Army',
subtitle: 'Summoning Registry',
accent: '#FF003C',
glyph: 'X',
description: 'Original shadow vault frame with crimson seals and graveborn shards.',
source: 'original',
},
};

export const LICENSED_ASSET_GUIDELINES = {
imagePolicy: 'Use only original, royalty-free, or user-licensed imagery.',
videoPolicy: 'Use only original animation or licensed background loops.',
cdnPolicy: 'Swap in remote assets through the visual asset manifest, not hard-coded UI.',
};
