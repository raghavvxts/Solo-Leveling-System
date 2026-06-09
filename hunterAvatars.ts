import { HunterRank } from './theme';

export type HunterAvatar = {
id: string;
name: string;
rank: HunterRank;
role: string;
motif: string;
accent: string;
glyph: string;
quote: string;
};

export const HUNTER_AVATARS: HunterAvatar[] = [
{ id: 'jinwoo', name: 'Sung Jinwoo', rank: 'S', role: 'Shadow Monarch', motif: 'Absolute system growth', accent: '#FF003C', glyph: 'SJ', quote: 'The weak do not survive in the world of gates.' },
{ id: 'haein', name: 'Cha Hae-In', rank: 'S', role: 'S-Rank Hunter', motif: 'Blade precision', accent: '#60A5FA', glyph: 'CH', quote: 'The System does not favor emotion. It rewards certainty.' },
{ id: 'jinho', name: 'Yoo Jinho', rank: 'E', role: 'Guild Support', motif: 'Loyalty and resources', accent: '#A78BFA', glyph: 'YJ', quote: 'A companion can become strength when the dungeon closes in.' },
{ id: 'gunhee', name: 'Go Gunhee', rank: 'S', role: 'Hunter Association Chairman', motif: 'Wisdom beyond rank', accent: '#FBBF24', glyph: 'GG', quote: 'Power is only meaningful when it protects the helpless.' },
{ id: 'yoonho', name: 'Baek Yoonho', rank: 'S', role: 'Guild Master', motif: 'Beast transformation', accent: '#34D399', glyph: 'BY', quote: 'A hunter must keep moving, even when the gate is already open.' },
{ id: 'jongin', name: 'Choi Jong-In', rank: 'S', role: 'Mage Guild Master', motif: 'Fire control', accent: '#EF4444', glyph: 'CJ', quote: 'There is no shortcut in a dungeon. Only survival or failure.' },
];