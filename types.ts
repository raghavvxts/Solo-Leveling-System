import { HunterRank, StatCategory, TaskStatus, TaskDifficulty } from './theme';

export interface Task {
id: string;
title: string;
subtitle: string;
manhwaDescription: string;
category: StatCategory;
difficultyStars: TaskDifficulty;
status: TaskStatus;
statReward: Partial<Record<StatCategory, number>>;
xpReward: number;
isMandatory: boolean;
completedAt?: number;
}

export interface ShadowSoldier {
id: string;
name: string;
title: string;
rarity: 'Common' | 'Rare' | 'Elite' | 'Monarch';
unlockedAt: number;
ability: string;
passiveBoostStat: StatCategory;
passiveBoostMultiplier: number;
iconEmoji: string;
bossOrigin: string;
}

export interface HunterProfile {
id: string;
name: string;
title: string;
hunterAvatarId?: string;
hunterAvatarName?: string;
hunterRank: HunterRank;
level: number;
totalXP: number;
xpToNextLevel: number;
strength: number;
agility: number;
intelligence: number;
perception: number;
vitality: number;
currentDayOfChallenge: number;
totalDays: number;
streakDays: number;
penaltyActive: boolean;
penaltyDeadline?: number;
lastCompletedDate?: string;
shadowArmy: ShadowSoldier[];
rankEvaluationPending: boolean;
createdAt: number;
}

export interface DailyLog {
date: string;
tasksCompleted: string[];
tasksSkipped: string[];
statGains: Partial<Record<StatCategory, number>>;
xpGained: number;
penaltyTriggered: boolean;
penaltyCompleted: boolean;
rankAdvanced?: HunterRank;
shadowUnlocked?: string;
}

export interface PenaltyQuest {
id: string;
title: string;
description: string;
durationMinutes: number;
isActive: boolean;
deadline: number;
completedAt?: number;
}

export interface RankEvaluationResult {
previousRank: HunterRank;
newRank: HunterRank;
advanced: boolean;
message: string;
}

export interface BossChallenge {
id: string;
name: string;
title: string;
description: string;
realWorldChallenge: string;
difficulty: TaskDifficulty;
daysRequired: number;
daysCompleted: number;
isDefeated: boolean;
shadowReward: ShadowSoldier;
unlockedAtLevel: number;
}

export interface Guild {
id: string;
name: string;
tag: string;
rank: HunterRank;
memberIds: string[];
createdAt: number;
}

export interface LeaderboardEntry {
hunterId: string;
hunterName: string;
hunterRank: HunterRank;
level: number;
totalXP: number;
streakDays: number;
shadowCount: number;
region: string;
}

export interface SystemNotification {
id: string;
type: 'quest' | 'levelup' | 'penalty' | 'rank' | 'shadow' | 'warning';
title: string;
message: string;
timestamp: number;
isRead: boolean;
}