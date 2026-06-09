import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { HunterProfile, Task, DailyLog, SystemNotification, BossChallenge, PenaltyQuest } from './types';
import { HunterRank, SystemTheme, StatCategory } from './theme';
import { DAILY_QUESTS, PENALTY_QUEST, BOSS_CHALLENGES } from './quests';
import { playQuestAlert, playLevelUp, playPenaltySiren, playRankReveal, playShadowExtract, playTaskComplete, playTaskSkip } from './audio';

const webStorage = {
async getItem(key: string): Promise<string | null> {
if (typeof window === 'undefined') return null;
return window.localStorage.getItem(key);
},
async setItem(key: string, value: string): Promise<void> {
if (typeof window === 'undefined') return;
window.localStorage.setItem(key, value);
},
async removeItem(key: string): Promise<void> {
if (typeof window === 'undefined') return;
window.localStorage.removeItem(key);
},
};

function getTodayString(): string {
return new Date().toISOString().split('T')[0];
}

function computeRank(totalXP: number): HunterRank {
const t = SystemTheme.rankThresholds;
if (totalXP >= t.S) return 'S';
if (totalXP >= t.A) return 'A';
if (totalXP >= t.B) return 'B';
if (totalXP >= t.C) return 'C';
if (totalXP >= t.D) return 'D';
return 'E';
}

function computeLevel(totalXP: number): number {
return Math.floor(1 + Math.sqrt(totalXP / 10));
}

function computeXPToNext(level: number): number {
return Math.pow(level + 1, 2) * 10;
}

function createDefaultProfile(name: string, hunterAvatarId?: string, hunterAvatarName?: string): HunterProfile {
return {
id: Date.now().toString(),
name,
title: 'E-Rank Hunter',
hunterAvatarId,
hunterAvatarName,
hunterRank: 'E',
level: 1,
totalXP: 0,
xpToNextLevel: 40,
strength: 10,
agility: 10,
intelligence: 10,
perception: 10,
vitality: 10,
currentDayOfChallenge: 1,
totalDays: 66,
streakDays: 0,
penaltyActive: false,
lastCompletedDate: undefined,
shadowArmy: [],
rankEvaluationPending: false,
createdAt: Date.now(),
};
}

interface HunterStore {
profile: HunterProfile | null;
quests: Task[];
dailyLogs: DailyLog[];
notifications: SystemNotification[];
bossChallenges: typeof BOSS_CHALLENGES;
penaltyQuest: PenaltyQuest | null;
isPenaltyOverlayVisible: boolean;
isRankRevealVisible: boolean;
rankRevealData: { from: HunterRank; to: HunterRank } | null;
systemInitialized: boolean;
initializeHunter: (name: string, hunterAvatarId?: string, hunterAvatarName?: string) => void;
completeTask: (taskId: string) => void;
skipTask: (taskId: string) => void;
checkMidnightPenalty: () => void;
completePenaltyQuest: () => void;
dismissRankReveal: () => void;
dismissNotification: (id: string) => void;
resetDailyQuests: () => void;
checkBossProgress: () => void;
addNotification: (notif: Omit<SystemNotification, 'id' | 'timestamp' | 'isRead'>) => void;
}

export const useHunterStore = create<HunterStore>()(
persist(
(set, get) => ({
profile: null,
quests: DAILY_QUESTS.map(q => ({ ...q })),
dailyLogs: [],
notifications: [],
bossChallenges: BOSS_CHALLENGES.map(b => ({ ...b })),
penaltyQuest: null,
isPenaltyOverlayVisible: false,
isRankRevealVisible: false,
rankRevealData: null,
systemInitialized: false,
initializeHunter: (name: string, hunterAvatarId?: string, hunterAvatarName?: string) => {
const profile = createDefaultProfile(name, hunterAvatarId, hunterAvatarName);
set({ profile, systemInitialized: true });
playQuestAlert();
get().addNotification({
type: 'quest',
title: '⚡ SYSTEM INITIALIZED',
message: `Hunter ${name} registered. Daily Quest window: 00:00 — 23:59. The Architect is watching.`,
});
},
completeTask: (taskId: string) => {
const { profile, quests } = get();
if (!profile) return;
const quest = quests.find(q => q.id === taskId);
if (!quest || quest.status === 'done') return;
const updatedQuests = quests.map(q =>
q.id === taskId ? { ...q, status: 'done' as const, completedAt: Date.now() } : q
);
const statGains: Partial<Record<StatCategory, number>> = quest.statReward;
const newProfile: HunterProfile = {
...profile,
totalXP: profile.totalXP + quest.xpReward,
strength: profile.strength + (statGains.Strength ?? 0),
agility: profile.agility + (statGains.Agility ?? 0),
intelligence: profile.intelligence + (statGains.Intelligence ?? 0),
perception: profile.perception + (statGains.Perception ?? 0),
vitality: profile.vitality + (statGains.Vitality ?? 0),
};
const newLevel = computeLevel(newProfile.totalXP);
const newRank = computeRank(newProfile.totalXP);
const leveledUp = newLevel > profile.level;
const ranked = newRank !== profile.hunterRank;
newProfile.level = newLevel;
newProfile.xpToNextLevel = computeXPToNext(newLevel);
if (ranked) {
newProfile.hunterRank = newRank;
newProfile.rankEvaluationPending = true;
set({
profile: newProfile,
quests: updatedQuests,
isRankRevealVisible: true,
rankRevealData: { from: profile.hunterRank, to: newRank },
});
playRankReveal();
get().addNotification({
type: 'rank',
title: `⚔ RANK ADVANCED: ${newRank}-RANK`,
message: `The Architect acknowledges your growth. You are no longer E-Rank fodder. Rank ${newRank} achieved.`,
});
} else {
set({ profile: newProfile, quests: updatedQuests });
}
if (leveledUp && !ranked) {
playLevelUp();
get().addNotification({
type: 'levelup',
title: `LEVEL ${newLevel} ACHIEVED`,
message: `Attribute gains locked in. Continue or fall behind.`,
});
} else if (!leveledUp && !ranked) {
playTaskComplete();
}
const allMandatoryDone = updatedQuests
.filter(q => q.isMandatory)
.every(q => q.status === 'done');
if (allMandatoryDone && newProfile.penaltyActive) {
set({ profile: { ...newProfile, penaltyActive: false }, isPenaltyOverlayVisible: false });
}
},
skipTask: (taskId: string) => {
const { quests, profile } = get();
if (!profile) return;
const quest = quests.find(q => q.id === taskId);
if (!quest || quest.status !== 'todo') return;
const updatedQuests = quests.map(q =>
q.id === taskId ? { ...q, status: 'skipped' as const } : q
);
set({ quests: updatedQuests });
playTaskSkip();
if (quest.isMandatory) {
get().addNotification({
type: 'warning',
title: '⚠ MANDATORY TASK SKIPPED',
message: `${quest.title} has been skipped. Penalty threshold risk elevated. Complete remaining tasks.`,
});
}
},
checkMidnightPenalty: () => {
const { profile, quests } = get();
if (!profile) return;
const mandatoryIncomplete = quests.filter(q => q.isMandatory && q.status !== 'done');
if (mandatoryIncomplete.length === 0) return;
const deadline = Date.now() + 3600 * 1000;
const penalty: PenaltyQuest = {
id: `penalty_${Date.now()}`,
title: '⚠ PENALTY QUEST — MANDATORY RE-EVALUATION',
description: 'The Architect has determined you have failed to meet the daily threshold. Complete this block immediately or face permanent stat reduction.',
durationMinutes: 60,
isActive: true,
deadline,
};
set({
penaltyQuest: penalty,
isPenaltyOverlayVisible: true,
profile: { ...profile, penaltyActive: true, penaltyDeadline: deadline },
});
playPenaltySiren();
get().addNotification({
type: 'penalty',
title: '🚨 PENALTY QUEST ACTIVATED',
message: 'You failed to complete mandatory tasks before midnight. The Architect demands immediate action. You have 1 hour.',
});
},
completePenaltyQuest: () => {
const { profile } = get();
if (!profile) return;
set({
isPenaltyOverlayVisible: false,
penaltyQuest: null,
profile: {
...profile,
penaltyActive: false,
penaltyDeadline: undefined,
streakDays: profile.streakDays + 1,
},
});
get().addNotification({
type: 'quest',
title: 'PENALTY CLEARED',
message: 'The Architect acknowledges your resolve. Streak preserved. Do not fail again.',
});
},
dismissRankReveal: () => {
set({ isRankRevealVisible: false, rankRevealData: null });
},
dismissNotification: (id: string) => {
set(state => ({
notifications: state.notifications.map(n =>
n.id === id ? { ...n, isRead: true } : n
),
}));
},
resetDailyQuests: () => {
const { profile } = get();
if (!profile) return;
const today = getTodayString();
const yesterday = profile.lastCompletedDate;
const completedAll = get().quests.filter(q => q.isMandatory).every(q => q.status === 'done');
let newStreak = profile.streakDays;
if (completedAll) {
newStreak = profile.streakDays + 1;
} else if (yesterday !== today) {
newStreak = 0;
}
set({
quests: DAILY_QUESTS.map(q => ({ ...q })),
profile: {
...profile,
streakDays: newStreak,
currentDayOfChallenge: Math.min(profile.currentDayOfChallenge + 1, profile.totalDays),
lastCompletedDate: today,
},
});
playQuestAlert();
},
checkBossProgress: () => {
const { bossChallenges, profile } = get();
if (!profile) return;
const updated = bossChallenges.map(boss => {
if (boss.isDefeated) return boss;
const allDoneToday = get().quests.filter(q => q.isMandatory).every(q => q.status === 'done');
if (!allDoneToday) return boss;
const newDays = boss.daysCompleted + 1;
if (newDays >= boss.daysRequired) {
playShadowExtract();
get().addNotification({
type: 'shadow',
title: `🌑 SHADOW EXTRACTION — ${boss.name.toUpperCase()}`,
message: `${boss.shadowReward.name} has been extracted from the defeated boss. ${boss.shadowReward.ability}`,
});
const updatedShadows = [...profile.shadowArmy, { ...boss.shadowReward, unlockedAt: Date.now() }];
set(state => ({
profile: state.profile ? { ...state.profile, shadowArmy: updatedShadows } : state.profile,
}));
return { ...boss, daysCompleted: newDays, isDefeated: true };
}
return { ...boss, daysCompleted: newDays };
});
set({ bossChallenges: updated });
},
addNotification: (notif) => {
const notification: SystemNotification = {
...notif,
id: `notif_${Date.now()}_${Math.random().toString(36).slice(2)}`,
timestamp: Date.now(),
isRead: false,
};
set(state => ({ notifications: [notification, ...state.notifications].slice(0, 50) }));
},
}),
{
name: 'solo-leveling-system-storage',
storage: createJSONStorage(() => (typeof window === 'undefined' ? AsyncStorage : webStorage)),
partialize: (state) => ({
profile: state.profile,
dailyLogs: state.dailyLogs,
bossChallenges: state.bossChallenges,
notifications: state.notifications,
systemInitialized: state.systemInitialized,
}),
}
)
);
