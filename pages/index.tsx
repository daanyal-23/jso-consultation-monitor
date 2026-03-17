import React, { useState, useRef, useEffect, useCallback } from 'react'
import Head from 'next/head'
import LiveIndicator from '../components/LiveIndicator'
import ReportCard from '../components/ReportCard'

interface Message { id: string; role: 'consultant' | 'candidate'; content: string; timestamp: Date }
interface Scores { tone_score: number; professionalism_score: number; engagement_score: number; indicator_status: 'green' | 'amber' | 'red' | 'idle' }
interface Report {
  overall_professionalism: number; tone_consistency: number; candidate_engagement: number
  quality_tier: string; what_went_well: string; friction_points: string
  coaching_note: string; candidate_action_items: string[]; session_summary: string
}

const SESSION_CONTEXT = {
  consultant_name: 'HR Consultant',
  candidate_name: 'Candidate',
  session_type: 'Career Guidance',
  candidate_market_readiness: 80,
  session_focus: 'Closing the Market Readiness gap'
}

const DEMO_SCRIPT: { role: 'consultant' | 'candidate'; content: string }[] = [
  { role: 'consultant', content: "Hello! Welcome to your JSO career consultation. I've reviewed your profile and noticed your Market Readiness score is at 80%. Let's work on closing that gap today. To start, what specific areas of your job search are you finding most challenging?" },
  { role: 'candidate', content: "Hi, thanks for taking the time. I'm struggling to figure out which certifications would help me stand out for AI Engineer roles. I've been applying but not getting many responses." },
  { role: 'consultant', content: "That's a great question. For AI engineering roles in Hyderabad and Bangalore, the market right now is heavily favouring candidates with hands-on cloud ML experience. I'd recommend looking at the AWS Machine Learning Specialty or the Google Professional ML Engineer certification. Both appear in over 60% of senior AI job descriptions in your target locations." },
  { role: 'candidate', content: "That's really helpful! Which one would you prioritise first given my current profile? And how long do they typically take to prepare for?" },
  { role: 'consultant', content: "Given your background, AWS ML Specialty first. Most candidates prepare in 6 to 8 weeks with consistent study. It also pairs well with your existing Python skills. The Google cert is valuable too but AWS tends to have stronger demand in the Hyderabad market specifically." },
  { role: 'candidate', content: "Perfect. What about my CV? The JSO platform flagged my Experience section title as misleading. Should I fix that before applying?" },
  { role: 'consultant', content: "Yes, definitely fix that. Rename it to Work Experience or Professional Experience. It's a quick change but ATS systems are strict about standard section headers. Also, consider consolidating your Programming Languages into a broader Technical Skills section so it reads better to both ATS and human reviewers." },
  { role: 'candidate', content: "Got it. One more thing - my Boolean search scripts on LinkedIn aren't getting many results. Is that normal?" },
  { role: 'consultant', content: "That suggests your query terms might be too specific. Try broadening your seniority terms. Instead of searching for Senior AI Engineer only, include AI Engineer, ML Engineer, and Applied Scientist as alternatives. Your JSO Boolean scripts are a strong starting point but they need quarterly refinement as job title trends shift." },
]

export default function Home() {
  const [view, setView] = useState<'consultant' | 'candidate'>('consultant')
  const [messages, setMessages] = useState<Message[]>([])
  const [scores, setScores] = useState<Scores>({ tone_score: 0, professionalism_score: 0, engagement_score: 0, indicator_status: 'idle' })
  const [isAnalysing, setIsAnalysing] = useState(false)
  const [sessionActive, setSessionActive] = useState(false)
  const [sessionEnded, setSessionEnded] = useState(false)
  const [report, setReport] = useState<Report | null>(null)
  const [showReport, setShowReport] = useState(false)
  const [demoIndex, setDemoIndex] = useState(0)
  const [isTyping, setIsTyping] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const chatRef = useRef<HTMLDivElement>(null)
  const analyseInterval = useRef<ReturnType<typeof setInterval> | null>(null)

  const scrollToBottom = () => {
    setTimeout(() => chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight, behavior: 'smooth' }), 100)
  }

  const analyseMessages = useCallback(async (msgs: Message[]) => {
    if (msgs.length < 2) return
    setIsAnalysing(true)
    try {
      const res = await fetch('/api/analyse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: msgs.slice(-6), sessionContext: SESSION_CONTEXT })
      })
      const data = await res.json()
      if (!data.error) setScores(data)
    } catch (e) { console.error(e) }
    setIsAnalysing(false)
  }, [])

  const addMessage = (role: 'consultant' | 'candidate', content: string) => {
    const msg: Message = { id: Date.now().toString(), role, content, timestamp: new Date() }
    setMessages(prev => {
      const updated = [...prev, msg]
      if (updated.length % 2 === 0) analyseMessages(updated)
      return updated
    })
    scrollToBottom()
  }

  const runDemoStep = useCallback(async () => {
    if (demoIndex >= DEMO_SCRIPT.length) return
    const step = DEMO_SCRIPT[demoIndex]
    setIsTyping(true)
    await new Promise(r => setTimeout(r, 1000))
    setIsTyping(false)
    addMessage(step.role, step.content)
    setDemoIndex(prev => prev + 1)
  }, [demoIndex])

  const startSession = () => {
    setSessionActive(true)
    setMessages([])
    setDemoIndex(0)
    setScores({ tone_score: 0, professionalism_score: 0, engagement_score: 0, indicator_status: 'idle' })
  }

  const sendMessage = () => {
    if (!inputValue.trim() || sessionEnded) return
    addMessage(view === 'consultant' ? 'consultant' : 'candidate', inputValue.trim())
    setInputValue('')
  }

  const endSession = async () => {
    if (messages.length < 2) return
    setSessionEnded(true)
    if (analyseInterval.current) clearInterval(analyseInterval.current)
    setIsAnalysing(true)
    try {
      const res = await fetch('/api/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages, sessionContext: SESSION_CONTEXT })
      })
      const data = await res.json()
      if (!data.error) { setReport(data); setShowReport(true) }
    } catch (e) { console.error(e) }
    setIsAnalysing(false)
  }

  const resetSession = () => {
    setSessionActive(false); setSessionEnded(false); setMessages([])
    setReport(null); setShowReport(false); setDemoIndex(0)
    setScores({ tone_score: 0, professionalism_score: 0, engagement_score: 0, indicator_status: 'idle' })
  }

  return (
    <>
      <Head>
        <title>JSO Consultation Monitor</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </Head>

      <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #0a0f1e 0%, #0d1526 50%, #0a1020 100%)' }}>

        {/* Header */}
        <div className="border-b px-6 py-4 flex items-center justify-between"
          style={{ borderColor: 'rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.02)' }}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold"
              style={{ background: 'linear-gradient(135deg, #6366f1, #818cf8)' }}>J</div>
            <div>
              <span className="font-semibold text-sm">JSO Consultation Monitor</span>
              <span className="text-xs opacity-30 ml-2 font-mono">JCM Agent v1.0</span>
            </div>
          </div>

          {/* View toggle */}
          <div className="flex items-center gap-1 p-1 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
            {(['consultant', 'candidate'] as const).map(v => (
              <button key={v} onClick={() => setView(v)}
                className="px-4 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 capitalize"
                style={view === v
                  ? { background: 'rgba(129,140,248,0.2)', color: '#818cf8', border: '1px solid rgba(129,140,248,0.3)' }
                  : { color: 'rgba(255,255,255,0.4)', border: '1px solid transparent' }}>
                {v === 'consultant' ? 'HR Consultant' : 'Candidate'} View
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {sessionActive && !sessionEnded && (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono"
                style={{ background: 'rgba(52,211,153,0.1)', border: '1px solid rgba(52,211,153,0.2)', color: '#34d399' }}>
                <div className="w-1.5 h-1.5 rounded-full bg-green-400" style={{ animation: 'pulse 2s infinite' }} />
                Session Active
              </div>
            )}
            {sessionEnded && (
              <div className="px-3 py-1.5 rounded-full text-xs font-mono"
                style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#ef4444' }}>
                Session Ended
              </div>
            )}
          </div>
        </div>

        <div className="flex h-[calc(100vh-65px)]">

          {/* Sidebar — only visible in consultant view */}
          {view === 'consultant' && (
            <div className="w-72 flex-shrink-0 p-4 border-r flex flex-col gap-4"
              style={{ borderColor: 'rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.01)' }}>

              {/* Session context */}
              <div className="rounded-2xl p-4 glass">
                <p className="text-xs font-mono uppercase tracking-widest opacity-40 mb-3">Session Context</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="opacity-50">Type</span>
                    <span className="font-medium">Career Guidance</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="opacity-50">Focus</span>
                    <span className="font-medium text-right text-xs">Market Readiness</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="opacity-50">Candidate Score</span>
                    <span className="font-mono" style={{ color: '#fbbf24' }}>80%</span>
                  </div>
                </div>
              </div>

              {/* Live indicator */}
              {sessionActive && (
                <LiveIndicator
                  status={scores.indicator_status}
                  toneScore={scores.tone_score}
                  professionalismScore={scores.professionalism_score}
                  engagementScore={scores.engagement_score}
                  isAnalysing={isAnalysing}
                />
              )}

              {/* Info note when not consultant */}
              <div className="rounded-2xl p-4 mt-auto" style={{ background: 'rgba(129,140,248,0.05)', border: '1px solid rgba(129,140,248,0.15)' }}>
                <p className="text-xs opacity-50 leading-relaxed">
                  The live indicator and session context panel are visible only in the HR Consultant view. Candidates see only the chat.
                </p>
              </div>
            </div>
          )}

          {/* Main chat area */}
          <div className="flex-1 flex flex-col">

            {!sessionActive ? (
              // Start screen
              <div className="flex-1 flex items-center justify-center p-8">
                <div className="text-center max-w-md animate-fadeIn">
                  <div className="w-20 h-20 rounded-3xl flex items-center justify-center text-4xl mx-auto mb-6"
                    style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(129,140,248,0.1))', border: '1px solid rgba(129,140,248,0.2)' }}>
                    🎯
                  </div>
                  <h1 className="text-3xl font-bold mb-3">JSO Consultation Monitor</h1>
                  <p className="opacity-50 text-sm leading-relaxed mb-8">
                    A prototype demonstration of the HR Consultation Monitoring Agent. 
                    Real-time quality analysis powered by AI across tone, professionalism, and candidate engagement.
                  </p>
                  <div className="space-y-3">
                    <button onClick={startSession}
                      className="w-full py-3 rounded-2xl font-semibold text-sm transition-all duration-200 hover:scale-105"
                      style={{ background: 'linear-gradient(135deg, #6366f1, #818cf8)', color: 'white' }}>
                      Start New Session
                    </button>
                    <p className="text-xs opacity-30">
                      Use demo script or type your own messages
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <>
                {/* Messages */}
                <div ref={chatRef} className="flex-1 overflow-y-auto p-6 space-y-4">
                  {messages.length === 0 && (
                    <div className="text-center opacity-30 text-sm mt-8 animate-fadeIn">
                      Session started. Send a message or use the demo script to begin.
                    </div>
                  )}

                  {messages.map((msg, idx) => (
                    <div key={msg.id} className="animate-slideIn flex gap-3"
                      style={{ animationDelay: `${idx * 0.05}s`, justifyContent: msg.role === 'consultant' ? 'flex-start' : 'flex-end' }}>
                      {msg.role === 'consultant' && (
                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                          style={{ background: 'rgba(129,140,248,0.2)', color: '#818cf8' }}>HR</div>
                      )}
                      <div className="max-w-md">
                        <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${msg.role === 'consultant' ? 'rounded-tl-sm' : 'rounded-tr-sm'}`}
                          style={msg.role === 'consultant'
                            ? { background: 'rgba(129,140,248,0.1)', border: '1px solid rgba(129,140,248,0.15)' }
                            : { background: 'rgba(52,211,153,0.1)', border: '1px solid rgba(52,211,153,0.15)' }}>
                          {msg.content}
                        </div>
                        <div className="flex items-center gap-2 mt-1 px-1">
                          <span className="text-xs opacity-25 font-mono">
                            {msg.role === 'consultant' ? 'HR Consultant' : 'Candidate'} · {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>
                      {msg.role === 'candidate' && (
                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                          style={{ background: 'rgba(52,211,153,0.2)', color: '#34d399' }}>C</div>
                      )}
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex gap-3 animate-fadeIn">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                        style={{ background: 'rgba(129,140,248,0.2)', color: '#818cf8' }}>HR</div>
                      <div className="px-4 py-3 rounded-2xl rounded-tl-sm"
                        style={{ background: 'rgba(129,140,248,0.08)', border: '1px solid rgba(129,140,248,0.12)' }}>
                        <div className="flex gap-1 items-center h-4">
                          {[0,1,2].map(i => (
                            <div key={i} className="w-1.5 h-1.5 rounded-full"
                              style={{ background: '#818cf8', opacity: 0.5, animation: `pulse 1s ease-in-out ${i * 0.2}s infinite` }} />
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Input area */}
                {!sessionEnded && (
                  <div className="p-4 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                    <div className="flex gap-3 mb-3">
                      <div className="flex-1 flex gap-2 p-1 rounded-2xl"
                        style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                        <input
                          value={inputValue}
                          onChange={e => setInputValue(e.target.value)}
                          onKeyDown={e => e.key === 'Enter' && sendMessage()}
                          placeholder={`Type as ${view === 'consultant' ? 'HR Consultant' : 'Candidate'}...`}
                          className="flex-1 bg-transparent px-3 py-2 text-sm outline-none placeholder-opacity-30"
                          style={{ color: 'white' }}
                        />
                        <button onClick={sendMessage}
                          className="px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-105"
                          style={{ background: 'linear-gradient(135deg, #6366f1, #818cf8)', color: 'white' }}>
                          Send
                        </button>
                      </div>
                    </div>

                    {/* Demo mode notice */}
                    <div className="px-3 py-2 rounded-xl text-xs leading-relaxed mb-1"
                      style={{ background: 'rgba(251,191,36,0.06)', border: '1px solid rgba(251,191,36,0.15)', color: 'rgba(251,191,36,0.75)' }}>
                      <span className="font-semibold">Demo Mode:</span> This prototype uses predefined consultation scenarios to demonstrate the AI monitoring workflow. Custom messages are supported and will be analysed by the AI alongside the demo script.
                    </div>
                    <div className="flex gap-2">
                      {demoIndex < DEMO_SCRIPT.length && (
                        <button onClick={runDemoStep}
                          className="flex-1 py-2 rounded-xl text-xs font-semibold transition-all duration-200"
                          style={{ background: 'rgba(129,140,248,0.1)', border: '1px solid rgba(129,140,248,0.2)', color: '#818cf8' }}>
                          Demo: Next Message ({demoIndex + 1}/{DEMO_SCRIPT.length})
                        </button>
                      )}
                      <button onClick={endSession}
                        className="py-2 px-4 rounded-xl text-xs font-semibold transition-all duration-200"
                        style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#ef4444' }}>
                        End Session
                      </button>
                    </div>
                  </div>
                )}

                {sessionEnded && (
                  <div className="p-4 border-t flex gap-3" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                    <button onClick={() => setShowReport(true)}
                      className="flex-1 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 hover:scale-105"
                      style={{ background: 'linear-gradient(135deg, #6366f1, #818cf8)', color: 'white' }}>
                      {isAnalysing ? 'Generating Report...' : 'View Session Report'}
                    </button>
                    <button onClick={resetSession}
                      className="py-3 px-5 rounded-2xl text-sm font-semibold transition-all"
                      style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                      New Session
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {showReport && report && <ReportCard report={report} onClose={() => setShowReport(false)} />}
    </>
  )
}
