export const SystemTheme = {
colors: {
bgPrimary: '#050812',
bgSecondary: '#0A1020',
bgPanel: 'rgba(7,14,28,0.92)',
bgPanelBorder: 'rgba(57,189,255,0.16)',
neonBlue: '#00E5FF',
neonBlueDim: 'rgba(0,229,255,0.42)',
neonBlueFaint: 'rgba(0,229,255,0.05)',
crimsonRed: '#FF003C',
crimsonDim: 'rgba(255,0,60,0.6)',
crimsonFaint: 'rgba(255,0,60,0.1)',
penaltyOverlay: 'rgba(180,0,30,0.18)',
gold: '#FFD700',
goldDim: 'rgba(255,215,0,0.7)',
textPrimary: '#E8F4FF',
textSecondary: 'rgba(191,209,235,0.58)',
textSystem: '#00E5FF',
rankE: '#9CA3AF',
rankD: '#6EE7B7',
rankC: '#60A5FA',
rankB: '#A78BFA',
rankA: '#FBBF24',
rankS: '#FF003C',
shadowPurple: '#7C3AED',
},
fonts: {
display: 'Orbitron',
heading: 'Rajdhani',
body: 'RobotoCondensed',
mono: 'SpaceMono',
},
spacing: {
xs: 4,
sm: 8,
md: 16,
lg: 24,
xl: 32,
xxl: 48,
},
radius: {
sm: 4,
md: 8,
lg: 12,
xl: 20,
pill: 999,
},
shadow: {
neon: {
shadowColor: '#00E5FF',
shadowOffset: { width: 0, height: 0 },
shadowOpacity: 0.8,
shadowRadius: 12,
elevation: 10,
},
crimson: {
shadowColor: '#FF003C',
shadowOffset: { width: 0, height: 0 },
shadowOpacity: 0.9,
shadowRadius: 16,
elevation: 12,
},
},
animation: {
fast: 150,
normal: 300,
slow: 600,
rankReveal: 1200,
},
rankThresholds: {
E: 0,
D: 100,
C: 250,
B: 500,
A: 900,
S: 1500,
},
};

export type HunterRank = 'E' | 'D' | 'C' | 'B' | 'A' | 'S';
export type StatCategory = 'Strength' | 'Agility' | 'Intelligence' | 'Perception' | 'Vitality';
export type TaskStatus = 'todo' | 'done' | 'skipped';
export type TaskDifficulty = 1 | 2 | 3 | 4 | 5;
