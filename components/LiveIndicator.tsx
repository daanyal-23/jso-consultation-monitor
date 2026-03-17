import React from 'react'

interface Props {
  status: 'green' | 'amber' | 'red' | 'idle'
  toneScore: number
  professionalismScore: number
  engagementScore: number
  isAnalysing: boolean
}

const statusConfig = {
  green:  { color: '#34d399', label: 'Session Healthy',      bg: 'rgba(52,211,153,0.1)',  border: 'rgba(52,211,153,0.25)' },
  amber:  { color: '#fbbf24', label: 'Attention Suggested',  bg: 'rgba(251,191,36,0.1)',  border: 'rgba(251,191,36,0.25)' },
  red:    { color: '#ef4444', label: 'Re-engagement Needed', bg: 'rgba(239,68,68,0.1)',   border: 'rgba(239,68,68,0.25)'  },
  idle:   { color: '#6b7280', label: 'Awaiting Messages',    bg: 'rgba(107,114,128,0.1)', border: 'rgba(107,114,128,0.2)' },
}

export default function LiveIndicator({ status, toneScore, professionalismScore, engagementScore, isAnalysing }: Props) {
  const cfg = statusConfig[status]

  const metrics = [
    { label: 'Tone',            score: toneScore,            color: '#818cf8' },
    { label: 'Professionalism', score: professionalismScore, color: '#34d399' },
    { label: 'Engagement',      score: engagementScore,      color: '#fb923c' },
  ]

  return (
    <div className="rounded-2xl p-5 transition-all duration-700"
      style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}>

      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="relative w-4 h-4 flex-shrink-0">
          {status !== 'idle' && (
            <div className={`indicator-pulse absolute inset-0 rounded-full`}
              style={{ background: cfg.color, ...(status !== 'idle' ? {} : {}) }} />
          )}
          <div className="absolute inset-0 rounded-full" style={{ background: cfg.color }} />
        </div>
        <div>
          <p className="text-xs font-mono uppercase tracking-widest opacity-50 mb-0.5">Live Quality Monitor</p>
          <p className="text-sm font-semibold" style={{ color: cfg.color }}>{cfg.label}</p>
        </div>
        {isAnalysing && (
          <div className="ml-auto flex gap-1 items-center">
            {[0,1,2].map(i => (
              <div key={i} className="w-1 h-1 rounded-full bg-white opacity-40"
                style={{ animation: `pulse 1s ease-in-out ${i * 0.2}s infinite` }} />
            ))}
          </div>
        )}
      </div>

      {/* Score bars */}
      <div className="space-y-3">
        {metrics.map(({ label, score, color }) => (
          <div key={label}>
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-xs opacity-60 font-medium">{label}</span>
              <span className="text-xs font-mono font-semibold" style={{ color }}>
                {status === 'idle' ? '--' : `${score}`}
              </span>
            </div>
            <div className="score-bar">
              <div className="score-bar-fill"
                style={{ width: status === 'idle' ? '0%' : `${score}%`, background: color }} />
            </div>
          </div>
        ))}
      </div>

      {/* Update note */}
      <p className="text-xs opacity-30 mt-4 font-mono">Updates every 60s</p>
    </div>
  )
}
