import { LEVELS } from './levels'

const ACHIEVEMENTS_KEY = 'optical-engineer-achievements'
const ACHIEVEMENT_STATS_KEY = 'optical-engineer-achievement-stats'

export const ACHIEVEMENTS = [
  {
    id: 'first_clear',
    name: '初次通关',
    description: '完成你的第一个关卡',
    icon: 'trophy',
    color: 'laser-yellow',
    check: (stats) => stats.completedLevels >= 1,
  },
  {
    id: 'no_hint_clear',
    name: '无提示通关',
    description: '不使用提示完成任意一个关卡',
    icon: 'lightbulb-off',
    color: 'laser-green',
    check: (stats) => stats.noHintClears >= 1,
  },
  {
    id: 'level_5',
    name: '光学学徒',
    description: '完成5个关卡',
    icon: 'star',
    color: 'laser-blue',
    check: (stats) => stats.completedLevels >= 5,
  },
  {
    id: 'all_clear',
    name: '光路大师',
    description: '完成全部10个关卡',
    icon: 'crown',
    color: 'laser-yellow',
    check: (stats) => stats.completedLevels >= LEVELS.length,
  },
  {
    id: 'no_hint_3',
    name: '独立思考者',
    description: '不使用提示完成3个关卡',
    icon: 'brain',
    color: 'laser-green',
    check: (stats) => stats.noHintClears >= 3,
  },
  {
    id: 'no_hint_all',
    name: '完美主义者',
    description: '不使用提示完成全部关卡',
    icon: 'gem',
    color: 'laser-green',
    check: (stats) => stats.noHintClears >= LEVELS.length,
  },
  {
    id: 'speed_clear',
    name: '速通达人',
    description: '在重置后1分钟内完成任意关卡',
    icon: 'zap',
    color: 'laser-red',
    check: (stats) => stats.fastClears >= 1,
  },
  {
    id: 'consecutive_clear',
    name: '连战连胜',
    description: '连续通关3个关卡（中途不返回关卡选择）',
    icon: 'flame',
    color: 'laser-red',
    check: (stats) => stats.consecutiveClears >= 3,
  },
]

export function getAchievementStats() {
  try {
    const raw = localStorage.getItem(ACHIEVEMENT_STATS_KEY)
    if (!raw) {
      return {
        completedLevels: 0,
        noHintClears: 0,
        fastClears: 0,
        consecutiveClears: 0,
        clearedWithNoHint: [],
        clearedLevels: [],
        levelStartTime: null,
      }
    }
    return JSON.parse(raw)
  } catch {
    return {
      completedLevels: 0,
      noHintClears: 0,
      fastClears: 0,
      consecutiveClears: 0,
      clearedWithNoHint: [],
      clearedLevels: [],
      levelStartTime: null,
    }
  }
}

export function saveAchievementStats(stats) {
  localStorage.setItem(ACHIEVEMENT_STATS_KEY, JSON.stringify(stats))
}

export function getUnlockedAchievements() {
  try {
    const raw = localStorage.getItem(ACHIEVEMENTS_KEY)
    if (!raw) return []
    return JSON.parse(raw)
  } catch {
    return []
  }
}

export function saveUnlockedAchievements(ids) {
  localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(ids))
}

export function checkAchievements(stats) {
  const unlocked = getUnlockedAchievements()
  const newlyUnlocked = []

  for (const achievement of ACHIEVEMENTS) {
    if (!unlocked.includes(achievement.id) && achievement.check(stats)) {
      newlyUnlocked.push(achievement)
    }
  }

  if (newlyUnlocked.length > 0) {
    const allUnlocked = [...unlocked, ...newlyUnlocked.map(a => a.id)]
    saveUnlockedAchievements(allUnlocked)
  }

  return newlyUnlocked
}

export function recordLevelStart() {
  const stats = getAchievementStats()
  stats.levelStartTime = Date.now()
  saveAchievementStats(stats)
}

export function recordLevelClear(levelId, usedHint) {
  const stats = getAchievementStats()
  let statsChanged = false

  if (!stats.clearedLevels.includes(levelId)) {
    stats.clearedLevels.push(levelId)
    stats.completedLevels = stats.clearedLevels.length
    statsChanged = true
  }

  stats.consecutiveClears += 1
  statsChanged = true

  if (!usedHint && !stats.clearedWithNoHint.includes(levelId)) {
    stats.clearedWithNoHint.push(levelId)
    stats.noHintClears = stats.clearedWithNoHint.length
    statsChanged = true
  }

  if (stats.levelStartTime) {
    const elapsed = (Date.now() - stats.levelStartTime) / 1000
    if (elapsed <= 60) {
      stats.fastClears += 1
    }
    stats.levelStartTime = null
    statsChanged = true
  }

  if (statsChanged) {
    saveAchievementStats(stats)
  }

  return checkAchievements(stats)
}

export function resetConsecutiveClears() {
  const stats = getAchievementStats()
  stats.consecutiveClears = 0
  saveAchievementStats(stats)
}
