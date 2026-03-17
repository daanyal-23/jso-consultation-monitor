import React from 'react'

interface Report {
  overall_professionalism: number
  tone_consistency: number
  candidate_engagement: number
  quality_tier: string
  what_went_well: string
  friction_points: string
  coaching_note: string
  candidate_action_items: string[]
  session_summary: string
}

interface Props { report: Report; onClose: () => void }

const tierConfig: Record<string, { color: string; bg: string; border: string }> = {
  'Excellent':         { color: '#34d399', bg: 'rgba(52,211,153,0.1)',  border: 'rgba(52,211,153,0.3)'  },
  'Good':              { color: '#818cf8', bg: 'rgba(129,140,248,0.1)', border: 'rgba(129,140,248,0.3)' },
  'Needs Improvement': { color: '#fbbf24', bg: 'rgba(251,191,36,0.1)',  border: 'rgba(251,191,36,0.3)'  },
  'Flagged':           { color: '#ef4444', bg: 'rgba(239,68,68,0.1)',   border: 'rgba(239,68,68,0.3)'   },
}

function ScoreCircle({ score, label, color }: { score: number; label: string; color: string }) {
  const r = 28
  const circ = 2 * Math.PI * r
  const dash = (score / 100) * circ
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-20 h-20">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 72 72">
          <circle cx="36" cy="36" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="5" />
          <circle cx="36" cy="36" r={r} fill="none" stroke={color} strokeWidth="5"
            strokeDasharray={`${dash} ${circ - dash}`} strokeLinecap="round"
            style={{ transition: 'stroke-dasharray 1.2s cubic-bezier(0.4,0,0.2,1)' }} />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl font-bold animate-scoreCount" style={{ color }}>{score}</span>
        </div>
      </div>
      <span className="text-xs opacity-50 font-medium text-center">{label}</span>
    </div>
  )
}

export default function ReportCard({ report, onClose }: Props) {
  const tier = tierConfig[report.quality_tier] || tierConfig['Good']

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)' }}>
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl animate-fadeIn"
        style={{ background: '#0d1526', border: '1px solid rgba(255,255,255,0.08)' }}>

        {/* Header */}
        <div className="p-6 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest opacity-40 mb-1">JSO Consultation Monitor</p>
              <h2 className="text-2xl font-bold">Session Report</h2>
            </div>
            <div className="flex items-center gap-3">
              <div className="px-3 py-1.5 rounded-full text-sm font-semibold"
                style={{ background: tier.bg, border: `1px solid ${tier.border}`, color: tier.color }}>
                {report.quality_tier}
              </div>
              <button onClick={onClose}
                className="w-8 h-8 rounded-full flex items-center justify-center text-lg opacity-40 hover:opacity-100 transition-opacity"
                style={{ background: 'rgba(255,255,255,0.05)' }}>
                ×
              </button>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Score circles */}
          <div className="flex justify-around py-2">
            <ScoreCircle score={report.overall_professionalism} label="Professionalism" color="#818cf8" />
            <ScoreCircle score={report.tone_consistency}        label="Tone Consistency" color="#34d399" />
            <ScoreCircle score={report.candidate_engagement}    label="Engagement"       color="#fb923c" />
          </div>

          {/* Summary */}
          <div className="rounded-2xl p-4" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <p className="text-xs font-mono uppercase tracking-widest opacity-40 mb-2">Session Summary</p>
            <p className="text-sm leading-relaxed opacity-80">{report.session_summary}</p>
          </div>

          {/* What went well + friction */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl p-4" style={{ background: 'rgba(52,211,153,0.05)', border: '1px solid rgba(52,211,153,0.15)' }}>
              <p className="text-xs font-mono uppercase tracking-widest mb-2" style={{ color: '#34d399', opacity: 0.7 }}>What Went Well</p>
              <p className="text-sm leading-relaxed opacity-75">{report.what_went_well}</p>
            </div>
            <div className="rounded-2xl p-4" style={{ background: 'rgba(251,191,36,0.05)', border: '1px solid rgba(251,191,36,0.15)' }}>
              <p className="text-xs font-mono uppercase tracking-widest mb-2" style={{ color: '#fbbf24', opacity: 0.7 }}>Friction Points</p>
              <p className="text-sm leading-relaxed opacity-75">{report.friction_points}</p>
            </div>
          </div>

          {/* Coaching note */}
          <div className="rounded-2xl p-4" style={{ background: 'rgba(129,140,248,0.05)', border: '1px solid rgba(129,140,248,0.2)' }}>
            <p className="text-xs font-mono uppercase tracking-widest mb-2" style={{ color: '#818cf8', opacity: 0.7 }}>Coaching Note for Consultant</p>
            <p className="text-sm leading-relaxed opacity-80">{report.coaching_note}</p>
          </div>

          {/* Candidate action items */}
          <div className="rounded-2xl p-4" style={{ background: 'rgba(251,146,60,0.05)', border: '1px solid rgba(251,146,60,0.15)' }}>
            <p className="text-xs font-mono uppercase tracking-widest mb-3" style={{ color: '#fb923c', opacity: 0.7 }}>Candidate Action Items</p>
            <div className="space-y-2">
              {report.candidate_action_items.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
                    style={{ background: 'rgba(251,146,60,0.2)', color: '#fb923c' }}>{i + 1}</span>
                  <p className="text-sm leading-relaxed opacity-75">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 pb-6">
          <p className="text-xs opacity-20 font-mono text-center">
            Generated by JSO Consultation Monitor. For prototype purposes, powered by OpenAI GPT models.
            Production implementation uses Anthropic Claude models.
          </p>
        </div>
      </div>
    </div>
  )
}
