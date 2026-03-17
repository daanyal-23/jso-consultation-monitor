import type { NextApiRequest, NextApiResponse } from 'next'

function randomScore(base = 70, variance = 20) {
  return Math.floor(base + Math.random() * variance)
}

function getIndicator(scores: number[]) {
  if (scores.some(s => s < 50)) return 'red'
  if (scores.some(s => s < 70)) return 'amber'
  return 'green'
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()

  const { messages } = req.body

  // Basic heuristic: if candidate responses are short → lower engagement
  const candidateMessages = messages.filter((m: any) => m.role === 'candidate')
  const avgLength =
    candidateMessages.reduce((acc: number, m: any) => acc + m.content.length, 0) /
    (candidateMessages.length || 1)

  let engagementBase = avgLength < 20 ? 60 : 75

  const tone = randomScore(75, 20)
  const professionalism = randomScore(75, 20)
  const engagement = randomScore(engagementBase, 20)

  const indicator = getIndicator([tone, professionalism, engagement])

  const flagReason =
    indicator === 'red'
      ? 'Low engagement or unclear guidance detected during consultation.'
      : null

  return res.status(200).json({
    tone_score: tone,
    professionalism_score: professionalism,
    engagement_score: engagement,
    indicator_status: indicator,
    flag_reason: flagReason
  })
}