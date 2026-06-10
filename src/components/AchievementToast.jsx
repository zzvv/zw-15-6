import { useEffect } from 'react'
import { Trophy, Lightbulb, Star, Crown, Brain, Gem, Zap, Flame, X } from 'lucide-react'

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

export default function AchievementToast({ achievement, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000)
    return () => clearTimeout(timer)
  }, [onClose])

  if (!achievement) return null

  const Icon = ICON_MAP[achievement.icon] || Trophy
  const color = COLOR_MAP[achievement.color] || '#ffcc00'

  return (
    <div className="fixed top-6 right-6 z-[100] animate-achievement-slide-in">
      <div
        className="bg-panel-bg border-2 rounded-xl p-4 shadow-2xl flex items-center gap-4 min-w-[280px]"
        style={{ borderColor: color, boxShadow: `0 0 30px ${color}40` }}
      >
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center shrink-0"
          style={{ backgroundColor: `${color}20`, boxShadow: `0 0 20px ${color}60` }}
        >
          <Icon className="w-7 h-7" style={{ color }} />
        </div>
        <div className="flex-1">
          <p className="text-xs uppercase tracking-wider mb-0.5" style={{ color }}>
            成就解锁
          </p>
          <h3 className="text-white font-bold text-base">{achievement.name}</h3>
          <p className="text-gray-400 text-xs mt-0.5">{achievement.description}</p>
        </div>
        <button
          onClick={onClose}
          className="text-gray-500 hover:text-white transition shrink-0 p-1"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
