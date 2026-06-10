import { ArrowLeft, Trophy, Lightbulb, Star, Crown, Brain, Gem, Zap, Flame, Lock } from 'lucide-react'
import { ACHIEVEMENTS, getUnlockedAchievements, getAchievementStats } from '../game/achievements'
import { LEVELS } from '../game/levels'

const ICON_MAP = {
  'trophy': Trophy,
  'lightbulb-off': Lightbulb,
  'star': Star,
  'crown': Crown,
  'brain': Brain,
  'gem': Gem,
  'zap': Zap,
  'flame': Flame,
}

const COLOR_MAP = {
  'laser-yellow': '#ffcc00',
  'laser-green': '#34c759',
  'laser-blue': '#007aff',
  'laser-red': '#ff3b30',
}

export default function Profile({ onBack }) {
  const unlockedIds = getUnlockedAchievements()
  const stats = getAchievementStats()
  const completedLevels = stats.completedLevels || 0

  return (
    <div className="h-screen w-screen bg-game-bg flex flex-col overflow-hidden">
      <div className="flex items-center gap-4 p-6 border-b border-panel-border shrink-0">
        <button
          onClick={onBack}
          className="p-2 rounded-lg hover:bg-panel-border transition text-gray-400 hover:text-white"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h2 className="text-2xl font-bold text-white">个人资料</h2>
      </div>

      <div className="flex-1 overflow-auto p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="bg-panel-bg border border-panel-border rounded-2xl p-6">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-laser-blue to-laser-green flex items-center justify-center shadow-lg">
                <Trophy className="w-10 h-10 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-1">光路工程师</h3>
                <p className="text-gray-400 text-sm mb-3">
                  已完成 {completedLevels} / {LEVELS.length} 关卡 · 已解锁 {unlockedIds.length} / {ACHIEVEMENTS.length} 成就
                </p>
                <div className="w-full bg-panel-border rounded-full h-2.5">
                  <div
                    className="bg-gradient-to-r from-laser-blue to-laser-green h-2.5 rounded-full transition-all duration-500"
                    style={{ width: `${(unlockedIds.length / ACHIEVEMENTS.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-laser-yellow" />
              成就徽章
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {ACHIEVEMENTS.map((achievement) => {
                const isUnlocked = unlockedIds.includes(achievement.id)
                const Icon = ICON_MAP[achievement.icon] || Trophy
                const color = COLOR_MAP[achievement.color] || '#ffcc00'

                return (
                  <div
                    key={achievement.id}
                    className={`relative rounded-xl border p-5 transition-all ${
                      isUnlocked
                        ? 'bg-panel-bg border-opacity-50'
                        : 'bg-gray-900/50 border-gray-800'
                    }`}
                    style={isUnlocked ? { borderColor: `${color}60` } : {}}
                  >
                    <div
                      className={`w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center transition-all ${
                        isUnlocked ? '' : 'opacity-30 grayscale'
                      }`}
                      style={
                        isUnlocked
                          ? {
                              backgroundColor: `${color}20`,
                              boxShadow: `0 0 20px ${color}40`,
                            }
                          : { backgroundColor: '#1a1a2e' }
                      }
                    >
                      {isUnlocked ? (
                        <Icon className="w-8 h-8" style={{ color }} />
                      ) : (
                        <Lock className="w-6 h-6 text-gray-600" />
                      )}
                    </div>
                    <h4
                      className={`text-center font-bold text-sm mb-1 ${
                        isUnlocked ? 'text-white' : 'text-gray-600'
                      }`}
                    >
                      {achievement.name}
                    </h4>
                    <p
                      className={`text-center text-xs leading-relaxed ${
                        isUnlocked ? 'text-gray-400' : 'text-gray-700'
                      }`}
                    >
                      {achievement.description}
                    </p>
                    {isUnlocked && (
                      <div
                        className="absolute top-2 right-2 w-2 h-2 rounded-full"
                        style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}` }}
                      />
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Star className="w-5 h-5 text-laser-blue" />
              游戏统计
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-panel-bg border border-panel-border rounded-xl p-4 text-center">
                <p className="text-3xl font-bold text-laser-green mb-1">{completedLevels}</p>
                <p className="text-xs text-gray-500">完成关卡</p>
              </div>
              <div className="bg-panel-bg border border-panel-border rounded-xl p-4 text-center">
                <p className="text-3xl font-bold text-laser-yellow mb-1">{unlockedIds.length}</p>
                <p className="text-xs text-gray-500">解锁成就</p>
              </div>
              <div className="bg-panel-bg border border-panel-border rounded-xl p-4 text-center">
                <p className="text-3xl font-bold text-laser-green mb-1">{stats.noHintClears || 0}</p>
                <p className="text-xs text-gray-500">无提示通关</p>
              </div>
              <div className="bg-panel-bg border border-panel-border rounded-xl p-4 text-center">
                <p className="text-3xl font-bold text-laser-red mb-1">{stats.fastClears || 0}</p>
                <p className="text-xs text-gray-500">速通次数</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
